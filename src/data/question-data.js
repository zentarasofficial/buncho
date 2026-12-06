// ─────────────────────────────────────────────────────────────────────────────────────────────
//  ALL interview questions live in this file. Add, edit or delete them here: there is no admin editor any more.
//  After you save / deploy, the site picks the changes up by itself (no script to run).
//
//  Structure:  questionData = { ai: [topic, ...], hr: [...], sql: [...], core: [...] }
//  A topic is one chip / card on the problems page. Each topic has its own file in ./topics/ and is imported below.
//  To add a topic: copy ./topics/rag-vector-db.js, rename it, then import it here and add it to its category list.
//
//  topic = {
//    name:  'RAG and Vector Databases',   // shown on the page
//    slug:  'rag-vector-db',              // optional. Short and lowercase. Default: made from the name. Do NOT change it later.
//    questions: [ question, ... ],        // shown in this order
//  }
//
//  question = {
//    title:     'What is RAG?',           // required
//    level:     'EASY',                   // 'EASY' | 'MEDIUM' | 'HARD'
//    pro:       false,                    // true = Pro question (the answer is only for Pro members)
//    asked:     72,                       // how often it is asked, 0-100 (%). Pro members see it. Leave out if unknown.
//    companies: ['Google', 'Amazon'],     // companies that asked it. Pro members see them.
//    id:        'what-is-rag',            // optional. Made from the title. Progress / bookmarks are saved against it,
//                                         // so if you reword a title later, set `id` to the old one to keep users' ticks.
//    answer: {                            // optional. Shown in the pop-up, under the details
//      summary: 'One line that sums the answer up.',
//      blocks: [ block, ... ],
//    },
//  }
//
//  Answer blocks (mix them as you like, keep each point short):
//    { type: 'points',  title: 'Key points', items: ['...', '...'] }
//    { type: 'compare', left:  { title: 'Without RAG', items: ['...'] },
//                       right: { title: 'With RAG',    items: ['...'] } }       // two columns, left = bad, right = good
//    { type: 'steps',   title: 'How it works', items: [{ title: 'Retrieve', text: '...' }, ...] }   // 1 → 2 → 3 flow
//    { type: 'cards',   title: 'Why', items: [{ title: 'Fresh data', text: '...' }, ...] }          // numbered cards
//    { type: 'tip',     text: 'Say this in the interview: ...' }                                  // highlighted line
// ─────────────────────────────────────────────────────────────────────────────────────────────

import { ragVectorDb } from './topics/rag-vector-db';

export const questionData = {
  ai: [ragVectorDb],
  hr: [],
  sql: [],
  core: [],
};