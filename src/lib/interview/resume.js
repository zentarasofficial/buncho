import { MAX_RESUME_BYTES, MAX_RESUME_CHARS } from './config';

/** Reads an uploaded PDF / text file, or pasted text. Returns { text } or { error }. */
export async function readResume(file, pasted) {
  let text = '';

  if (file && typeof file === 'object' && typeof file.arrayBuffer === 'function' && file.size > 0) {
    if (file.size > MAX_RESUME_BYTES) return { error: 'That file is too large. Upload a resume under 4 MB.' };
    const name = String(file.name ?? '').toLowerCase();
    const bytes = new Uint8Array(await file.arrayBuffer());

    if (name.endsWith('.pdf') || file.type === 'application/pdf') {
      try {
        const { getDocumentProxy, extractText } = await import('unpdf');
        const pdf = await getDocumentProxy(bytes);
        const out = await extractText(pdf, { mergePages: true });
        text = String(out.text ?? '');
      } catch {
        return { error: 'We could not read that PDF. Paste your resume text instead.' };
      }
    } else if (name.endsWith('.txt') || name.endsWith('.md') || String(file.type).startsWith('text/')) {
      text = new TextDecoder().decode(bytes);
    } else {
      return { error: 'Upload a PDF or a text file, or paste your resume.' };
    }
  } else {
    text = String(pasted ?? '');
  }

  text = text.replace(/\r\n/g, '\n').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  if (text.length < 200) {
    return { error: 'We could not find enough text in your resume. If it is a scanned PDF, paste the text instead.' };
  }
  return { text: text.slice(0, MAX_RESUME_CHARS) };
}