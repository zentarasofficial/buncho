import { PDFDocument, PDFString, rgb } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { FONT_B64 } from './pdf-fonts';
import { extractQuestions } from './tree';

// Turns one topic into a PDF of its QUESTIONS ONLY (answers are never written into the file). Used by the Pro-only download
// (/api/topics/[slug]/pdf). Pure JavaScript, no browser and no font files on disk, so it runs on any serverless host.

const PAGE = { w: 595.28, h: 841.89, left: 52, right: 52, top: 58, bottom: 64 };
const CONTENT_W = PAGE.w - PAGE.left - PAGE.right;
const LH = 1.45; // line height as a multiple of the font size
const ASC = 1.07; // distance from the top of a line box to its baseline, in font sizes

const C = {
  ink: rgb(0.11, 0.12, 0.14),
  muted: rgb(0.4, 0.43, 0.48),
  line: rgb(0.87, 0.88, 0.91),
  accent: rgb(0.06, 0.5, 0.42),
};

const LEVEL_LABEL = { EASY: 'Easy', MEDIUM: 'Medium', HARD: 'Hard' };

const b64 = (s) => Uint8Array.from(Buffer.from(s, 'base64'));

class Writer {
  constructor(doc, fonts, chars) {
    this.doc = doc;
    this.fonts = fonts;
    this.chars = chars; // code points the fonts can draw
    this.page = null;
    this.y = 0;
    this.newPage();
  }

  newPage() {
    this.page = this.doc.addPage([PAGE.w, PAGE.h]);
    this.y = PAGE.h - PAGE.top;
  }

  /** Makes sure `h` points fit on this page, otherwise starts a new one. */
  ensure(h) {
    if (this.y - h < PAGE.bottom) this.newPage();
  }

  /** Text the fonts can draw: control characters removed, emoji and unknown symbols turned into "?". */
  clean(text) {
    let out = '';
    for (const ch of String(text ?? '').replace(/\r\n?/g, '\n').replace(/\t/g, '    ')) {
      const cp = ch.codePointAt(0);
      if (ch === '\n') out += ch;
      else if (cp < 32 || cp === 0x7f || (cp >= 0x200b && cp <= 0x200f) || cp === 0xfe0f || cp === 0xfeff) continue;
      else if (cp === 0xa0) out += ' ';
      else out += this.chars.has(cp) ? ch : '?';
    }
    return out;
  }

  width(text, face, size) {
    return this.fonts[face].widthOfTextAtSize(text, size);
  }

  hline(x1, x2, y, color = C.line, thickness = 0.7) {
    this.page.drawLine({ start: { x: x1, y }, end: { x: x2, y }, thickness, color });
  }

  text(str, x, baseline, face, size, color) {
    if (!str) return;
    this.page.drawText(str, { x, y: baseline, font: this.fonts[face], size, color });
  }

  /** Draws wrapped text. runs: [{ text, face, size?, color? }]  box: { x, width, size } */
  paragraph(runs, box) {
    const size = box.size;
    const lh = size * LH;
    for (const line of this.wrap(runs, box.width, size)) {
      this.ensure(lh);
      const baseline = this.y - size * ASC;
      let x = box.x;
      for (const seg of line.segs) {
        this.text(seg.text, x, baseline, seg.run.face, seg.run.size ?? size, seg.run.color ?? C.ink);
        x += seg.w;
      }
      this.y -= lh;
    }
  }

  /** Greedy word wrap. Returns lines of segments { text, w, run }. */
  wrap(runs, width, size) {
    const lines = [];
    let segs = [];
    let used = 0;
    const flush = () => {
      while (segs.length && /^\s+$/.test(segs[segs.length - 1].text)) segs.pop();
      const last = segs[segs.length - 1];
      if (last) {
        const trimmed = last.text.replace(/\s+$/, '');
        if (trimmed !== last.text) {
          last.text = trimmed;
          last.w = this.width(trimmed, last.run.face, last.run.size ?? size);
        }
      }
      lines.push({ segs });
      segs = [];
      used = 0;
    };
    const push = (text, run, w) => {
      const prev = segs[segs.length - 1];
      if (prev && prev.run === run) {
        prev.text += text;
        prev.w += w;
      } else segs.push({ text, run, w });
      used += w;
    };

    for (const run of runs) {
      const rsize = run.size ?? size;
      for (const token of this.clean(run.text).replace(/\n/g, ' ').split(/(\s+)/)) {
        if (!token) continue;
        const isSpace = /^\s+$/.test(token);
        if (isSpace && used === 0) continue; // no leading spaces on a line
        let w = this.width(token, run.face, rsize);
        if (isSpace) {
          if (used + w <= width) push(token, run, w);
          continue;
        }
        if (used + w > width && used > 0) flush();
        if (w > width) {
          // a word longer than a line (a URL, say): break it by characters
          let chunk = '';
          for (const ch of token) {
            const cw = this.width(chunk + ch, run.face, rsize);
            if (cw > width - used && chunk) {
              push(chunk, run, this.width(chunk, run.face, rsize));
              flush();
              chunk = '';
            }
            chunk += ch;
          }
          if (chunk) push(chunk, run, this.width(chunk, run.face, rsize));
        } else {
          push(token, run, w);
        }
      }
    }
    if (segs.length || lines.length === 0) flush();
    return lines;
  }
}

/* ------------------------------- the public API ------------------------------- */

/**
 * @param {{ topic: { name: string, slug: string, content: object }, categoryLabel: string, licensee?: string }} input
 * @returns {Promise<Uint8Array>} the PDF
 */
export async function buildTopicPdf({ topic, categoryLabel, licensee = '' }) {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const [regular, bold, italic] = await Promise.all(['regular', 'bold', 'italic'].map((k) => doc.embedFont(b64(FONT_B64[k]), { subset: true })));
  const fonts = { regular, bold, italic };
  const w = new Writer(doc, fonts, new Set(regular.getCharacterSet()));

  const questions = extractQuestions(topic.content);
  const title = w.clean(topic.name);
  doc.setTitle(`${title}: interview questions`);
  doc.setAuthor('Buncho');
  doc.setCreator('buncho.live');
  doc.setProducer('buncho.live');

  // ---- header of the first page
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
  w.paragraph([{ text: `BUNCHO  ·  ${categoryLabel.trim().toUpperCase()}`, face: 'bold', color: C.accent, size: 8.5 }], { x: PAGE.left, width: CONTENT_W, size: 8.5 });
  w.y -= 4;
  w.paragraph([{ text: title, face: 'bold', size: 22 }], { x: PAGE.left, width: CONTENT_W, size: 22 });
  w.y -= 3;
  w.paragraph(
    [{ text: `${questions.length} question${questions.length === 1 ? '' : 's'}  ·  ${today}`, face: 'regular', color: C.muted, size: 9.5 }],
    { x: PAGE.left, width: CONTENT_W, size: 9.5 },
  );
  w.y -= 8;
  w.hline(PAGE.left, PAGE.w - PAGE.right, w.y, C.line, 1);
  w.y -= 12;

  // ---- the questions
  questions.forEach((q, i) => {
    w.ensure(60);
    if (i > 0) {
      w.y -= 6;
      w.hline(PAGE.left, PAGE.w - PAGE.right, w.y);
      w.y -= 12;
    }
    w.paragraph(
      [
        { text: `Q${i + 1}.  `, face: 'bold', color: C.accent, size: 12.5 },
        { text: q.title, face: 'bold', size: 12.5 },
      ],
      { x: PAGE.left, width: CONTENT_W, size: 12.5 },
    );
    const meta = [];
    if (q.difficulty) meta.push(LEVEL_LABEL[q.difficulty]);
    if (q.pro) meta.push('Pro question');
    if (q.companies.length) meta.push(`Asked at ${q.companies.join(', ')}`);
    if (q.asked !== null) meta.push(`Asked in ${q.asked}% of interviews`);
    if (meta.length) {
      w.y -= 1;
      w.paragraph([{ text: meta.join('  ·  '), face: 'regular', color: C.muted, size: 8.8 }], { x: PAGE.left, width: CONTENT_W, size: 8.8 });
    }
  });

  // ---- footer on every page
  const pages = doc.getPages();
  const left = w.clean(`buncho.live  ·  ${topic.name}`);
  const licence = licensee ? w.clean(`Personal copy for ${licensee}. Please do not share.`) : '';
  pages.forEach((page, i) => {
    page.drawLine({ start: { x: PAGE.left, y: 44 }, end: { x: PAGE.w - PAGE.right, y: 44 }, thickness: 0.6, color: C.line });
    page.drawText(left.slice(0, 90), { x: PAGE.left, y: 32, size: 8, font: regular, color: C.muted });
    const label = `Page ${i + 1} of ${pages.length}`;
    page.drawText(label, { x: PAGE.w - PAGE.right - regular.widthOfTextAtSize(label, 8), y: 32, size: 8, font: regular, color: C.muted });
    if (licence) page.drawText(licence.slice(0, 120), { x: PAGE.left, y: 21, size: 6.8, font: italic, color: C.muted });
  });

  return doc.save();
}