// Topic: RAG and Vector Databases (AI category). Copy this file to add another topic, then import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js
// NOTE: `level`, `pro`, `asked` and `companies` on the questions added from the PDF are placeholders. Edit them to match your real data.

export const ragVectorDb = {
  name: 'RAG and Vector Databases',
  slug: 'rag-vector-db',
  questions: [
    // ───────────── ORIGINAL 10 QUESTIONS ─────────────
    {
      title: 'What is RAG (Retrieval-Augmented Generation)?',
      level: 'EASY',
      asked: 82,
      companies: ['Google', 'Microsoft', 'Amazon', 'Flipkart'],
      answer: {
        summary: 'RAG lets an LLM look up relevant documents first, then answer using them instead of guessing from memory.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Without RAG', items: ['Answers only from training data', 'Can be outdated', 'Makes up facts (hallucinates)', 'Knows nothing about your private data'] },
            right: { title: 'With RAG', items: ['Looks up your documents first', 'Always as fresh as your data', 'Answers grounded in sources', 'Can cite where the answer came from'] },
          },
          {
            type: 'steps',
            title: 'How it works',
            items: [
              { title: 'Retrieve', text: 'Embed the question, fetch the closest chunks from a vector DB' },
              { title: 'Augment', text: 'Put those chunks into the prompt as context' },
              { title: 'Generate', text: 'The LLM answers using only that context' },
            ],
          },
        ],
      },
    },
    {
      title: 'What problem does RAG solve that fine-tuning does not?',
      level: 'MEDIUM',
      pro: true,
      asked: 68,
      companies: ['Amazon', 'Meta', 'Atlassian'],
      answer: {
        summary: 'Fine-tuning changes how the model behaves; RAG changes what the model knows at answer time.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Fine-tuning', items: ['Bakes knowledge into weights', 'Needs retraining for every data change', 'Expensive (GPU, data prep)', 'No source to point to'] },
            right: { title: 'RAG', items: ['Knowledge stays in an external store', 'Update a document, answer changes at once', 'Cheap to run and update', 'Every answer can cite its source'] },
          },
          { type: 'tip', text: 'Say this: use fine-tuning for style and format, RAG for facts. They also combine well.' },
        ],
      },
    },
    {
      title: 'Why do we need RAG?',
      level: 'EASY',
      asked: 74,
      companies: ['Microsoft', 'Swiggy', 'Zomato'],
      answer: {
        summary: 'LLMs are frozen in time and blind to private data. RAG fixes both without retraining.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Fresh knowledge', text: 'The model has a training cut-off; RAG reads today’s data.' },
              { title: 'Fewer hallucinations', text: 'Answers are grounded in retrieved text, not guesses.' },
              { title: 'Private data', text: 'Use company docs without sending them into model training.' },
              { title: 'Trust and audit', text: 'Show the source passage so users can verify.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is a vector database and why is it used in RAG?',
      level: 'EASY',
      asked: 70,
      companies: ['Google', 'Amazon', 'Databricks'],
      answer: {
        summary: 'A vector DB stores embeddings and finds the nearest ones fast, so search works on meaning, not exact words.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Stores each chunk as an embedding (a list of numbers capturing meaning)',
              'Finds nearest neighbours by cosine / dot-product / L2 distance',
              'Uses approximate indexes (HNSW, IVF) to stay fast on millions of vectors',
              'Also keeps metadata so you can filter (user, date, source)',
              'Examples: Pinecone, Weaviate, Qdrant, Milvus, pgvector, FAISS',
            ],
          },
        ],
      },
    },
    {
      title: 'How do you choose a chunking strategy for documents?',
      level: 'MEDIUM',
      asked: 66,
      companies: ['Microsoft', 'Adobe', 'Walmart'],
      answer: {
        summary: 'Chunks must be small enough to be precise and big enough to keep their meaning.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Chunks too small', items: ['Lose context', 'Answer split across chunks', 'More noise in top-k'] },
            right: { title: 'Chunks too big', items: ['Diluted embeddings', 'Wastes prompt tokens', 'Misses the exact passage'] },
          },
          {
            type: 'points',
            title: 'What to do',
            items: ['Start at 300–500 tokens with 10–15% overlap', 'Split on structure first (headings, paragraphs), then size', 'Keep titles / section names in each chunk’s metadata', 'Measure retrieval quality and tune, do not guess'],
          },
        ],
      },
    },
    {
      title: 'What are embeddings and how are they used for retrieval?',
      level: 'EASY',
      asked: 72,
      companies: ['Google', 'Meta', 'Razorpay'],
      answer: {
        summary: 'An embedding turns text into a vector so that similar meanings sit close together.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Embed documents', text: 'Run each chunk through an embedding model, store the vector' },
              { title: 'Embed the query', text: 'Use the same model for the user question' },
              { title: 'Compare', text: 'Return the top-k closest vectors by cosine similarity' },
            ],
          },
          { type: 'tip', text: 'Always use the same embedding model for documents and queries, or distances become meaningless.' },
        ],
      },
    },
    {
      title: 'Explain cosine similarity vs dot product vs Euclidean distance.',
      level: 'MEDIUM',
      pro: true,
      asked: 52,
      companies: ['Amazon', 'Nvidia'],
      answer: {
        summary: 'They measure closeness differently; for normalised embeddings cosine and dot product rank the same.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Cosine', text: 'Angle between vectors. Ignores length. Default for text.' },
              { title: 'Dot product', text: 'Angle and length. Fast; same as cosine when vectors are normalised.' },
              { title: 'Euclidean (L2)', text: 'Straight-line distance. Sensitive to magnitude.' },
            ],
          },
          { type: 'tip', text: 'Use whichever metric the embedding model was trained with.' },
        ],
      },
    },
    {
      title: 'How does HNSW work, and why is approximate search used?',
      level: 'HARD',
      pro: true,
      asked: 45,
      companies: ['Google', 'Pinecone', 'Databricks'],
      answer: {
        summary: 'HNSW is a layered graph that lets search jump close to the target quickly, trading a little recall for large speed.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Top layers', text: 'Few nodes, long links: take big jumps toward the query' },
              { title: 'Go down', text: 'Each lower layer has more nodes and shorter links: refine' },
              { title: 'Bottom layer', text: 'Search neighbours greedily and return the best k' },
            ],
          },
          {
            type: 'points',
            title: 'Trade-offs',
            items: ['Exact search is O(N): too slow at millions of vectors', 'efSearch up = better recall, slower', 'M up = better recall, more memory', 'Alternatives: IVF (clusters), PQ (compression)'],
          },
        ],
      },
    },
    {
      title: 'How do you evaluate a RAG system?',
      level: 'HARD',
      pro: true,
      asked: 58,
      companies: ['Microsoft', 'Atlassian', 'Uber'],
      answer: {
        summary: 'Evaluate retrieval and generation separately, otherwise you cannot tell which part is failing.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Retrieval', items: ['Recall@k / hit rate', 'MRR, nDCG', 'Is the right chunk in the top-k?'] },
            right: { title: 'Generation', items: ['Faithfulness (grounded in context?)', 'Answer relevance', 'Correctness vs a gold answer'] },
          },
          { type: 'tip', text: 'Build a small golden question set first. Tools: RAGAS, TruLens, LLM-as-judge.' },
        ],
      },
    },
    {
      title: 'How do you reduce hallucinations in a RAG pipeline?',
      level: 'MEDIUM',
      asked: 64,
      companies: ['Amazon', 'Microsoft', 'PhonePe'],
      answer: {
        summary: 'Retrieve better, instruct the model to stay inside the context, and verify the answer.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Improve retrieval: hybrid search (BM25 + vectors), reranker, metadata filters',
              'Prompt: “answer only from the context, otherwise say you do not know”',
              'Return citations and check each claim against its chunk',
              'Lower temperature for factual answers',
              'Add a fallback when the top score is below a threshold',
            ],
          },
        ],
      },
    },

    // ───────────── ADDED FROM PDF ─────────────

    // ── RAG basics and pipeline ──
    {
      title: 'What is the difference between a query and a prompt?',
      level: 'EASY',
      asked: 48,
      companies: ['Microsoft', 'Flipkart'],
      answer: {
        summary: 'The query is what the user asks. The prompt is everything the LLM actually receives.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Query', items: ['The user’s question or request', 'Used to search the vector DB', 'Short, natural language'] },
            right: { title: 'Prompt', items: ['The complete input to the LLM', 'Instructions + retrieved chunks + chat history + query', 'Built by your pipeline'] },
          },
        ],
      },
    },
    {
      title: 'Walk through a RAG system end to end.',
      level: 'MEDIUM',
      pro: true,
      asked: 78,
      companies: ['Google', 'Amazon', 'Microsoft', 'Meta'],
      answer: {
        summary: 'Two phases: an offline indexing phase that prepares the knowledge base, and an online phase that retrieves and generates per question.',
        blocks: [
          {
            type: 'steps',
            title: 'Indexing (offline)',
            items: [
              { title: 'Ingest', text: 'Collect data from sources; a document loader extracts the text' },
              { title: 'Clean', text: 'Remove extra whitespace and duplicates, keep useful formatting and metadata' },
              { title: 'Chunk', text: 'Split into smaller pieces so retrieval stays precise, with a little overlap' },
              { title: 'Embed', text: 'Turn each chunk into a vector; keep the original text as payload' },
              { title: 'Store', text: 'Save vector + text + metadata (doc name, page, section) in a vector DB' },
            ],
          },
          {
            type: 'steps',
            title: 'Retrieval and generation (online)',
            items: [
              { title: 'Embed the query', text: 'Same embedding model as the documents' },
              { title: 'Retrieve', text: 'Semantic, keyword or hybrid search, with optional metadata filters, top-k' },
              { title: 'Rerank', text: 'Second-stage reorder for precision, drop irrelevant context' },
              { title: 'Generate', text: 'LLM gets the query + retrieved context and writes the final answer' },
            ],
          },
          { type: 'tip', text: 'Mention that indexing is offline and retrieval is online. It shows you understand where the latency lives.' },
        ],
      },
    },
    {
      title: 'Which retrieval method would you choose: semantic, keyword or hybrid?',
      level: 'EASY',
      asked: 60,
      companies: ['Amazon', 'Walmart', 'Swiggy'],
      answer: {
        summary: 'It depends on the data and the queries. For enterprise systems where both meaning and exact terms matter, start with hybrid and measure it.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Semantic', text: 'Matches meaning, not exact words. Best for natural-language questions.' },
              { title: 'Keyword', text: 'Exact word match. Best for names, codes and identifiers.' },
              { title: 'Hybrid', text: 'Keyword + vector. More robust, but more complex and more expensive.' },
            ],
          },
          { type: 'tip', text: 'Back your choice with metrics: context precision and recall.' },
        ],
      },
    },
    {
      title: 'Which chunking strategy would you use?',
      level: 'EASY',
      asked: 62,
      companies: ['Microsoft', 'Adobe', 'Atlassian'],
      answer: {
        summary: 'It depends on the document type. Start with recursive chunking, then move to structure-aware or parent-child for structured documents.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Fixed-size', text: 'Simple and fast, but can cut sentences in half.' },
              { title: 'Recursive', text: 'Splits on paragraphs, lines, sentences, words in turn. Good default.' },
              { title: 'Sentence-based', text: 'Complete sentences. Good when sentence-level meaning matters.' },
              { title: 'Semantic', text: 'Splits at topic changes using embeddings. Better chunks, higher cost.' },
              { title: 'Structure-based', text: 'Uses headings, sections, tables. Great for PDFs, docs and papers.' },
              { title: 'Parent-child', text: 'Search small child chunks, send the larger parent to the LLM.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do you decide the chunk overlap?',
      level: 'EASY',
      asked: 50,
      companies: ['Microsoft', 'Walmart'],
      answer: {
        summary: 'Treat overlap as a parameter to experiment with. Start around 10–15% and check whether it really improves retrieval.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Too little overlap', items: ['Context lost at chunk boundaries', 'Key facts split across two chunks'] },
            right: { title: 'Too much overlap', items: ['Redundant, duplicate chunks', 'More storage and retrieval cost'] },
          },
          { type: 'tip', text: 'Evaluate with context precision, context recall and context relevancy before changing it.' },
        ],
      },
    },
    {
      title: 'How do you evaluate whether a chunking strategy is better?',
      level: 'MEDIUM',
      asked: 54,
      companies: ['Microsoft', 'Atlassian', 'Uber'],
      answer: {
        summary: 'Compare strategies on the same evaluation set, changing only the chunking, and look at retrieval quality, answer quality and cost.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Retrieval metrics', items: ['Context precision: how much retrieved context is relevant', 'Context recall: does it contain the needed info', 'Hit rate: at least one relevant chunk found', 'Context relevancy: relevance to the query'] },
            right: { title: 'Answer metrics', items: ['Faithfulness: supported by context', 'Answer relevancy: addresses the question', 'Answer correctness: matches the expected answer'] },
          },
          { type: 'tip', text: 'Good retrieval does not automatically mean good answers. Always check both.' },
        ],
      },
    },
    {
      title: 'Can chunk size affect hallucinations?',
      level: 'MEDIUM',
      asked: 40,
      companies: ['Amazon', 'Meta'],
      answer: {
        summary: 'Yes, indirectly. Chunk size decides how much relevant context the LLM receives.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Too small: missing context, so the model fills the gaps',
              'Too big: noise and irrelevant text distract the model',
              'Find a size that keeps meaning but stays precise',
              'Measure faithfulness to confirm answers are supported by the retrieved context',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between naive RAG, advanced RAG and modular RAG?',
      level: 'MEDIUM',
      asked: 56,
      companies: ['Google', 'Microsoft', 'Databricks'],
      answer: {
        summary: 'Naive RAG is retrieve then generate. Advanced RAG adds stages to improve quality. Modular RAG treats each stage as a swappable component.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Naive RAG', text: 'Basic pipeline. Can return irrelevant chunks; no query optimisation; no reranking.' },
              { title: 'Advanced RAG', text: 'Adds query rewriting, multi-stage retrieval, reranking and feedback loops.' },
              { title: 'Modular RAG', text: 'Composable parts (router, retriever, reranker, memory, tools) you can rearrange per use case.' },
            ],
          },
        ],
      },
    },

    // ── Prompting, context and generation ──
    {
      title: 'How do you build the prompt and assemble context for the LLM?',
      level: 'MEDIUM',
      asked: 57,
      companies: ['Microsoft', 'Amazon', 'Atlassian'],
      answer: {
        summary: 'Use a clear structure, respect the token budget, order chunks on purpose, and treat retrieved text as untrusted.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Structure: instruction (answer only from context, say when unknown, cite) → chunks with ID and source → user question',
              'Budget tokens: reserve room for the answer and chat history; drop the weakest chunks instead of cutting one mid-sentence',
              'Order deliberately (best first, or best at start and end); deduplicate overlaps; merge adjacent chunks from the same doc',
              'Delimit retrieved text and treat it as data, to reduce prompt injection risk',
            ],
          },
        ],
      },
    },
    {
      title: 'How do you get the model to cite sources and stay grounded?',
      level: 'MEDIUM',
      asked: 49,
      companies: ['Microsoft', 'Google', 'Atlassian'],
      answer: {
        summary: 'Number the chunks, require inline citations, then validate that citations exist and actually support the claims.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Prompt', text: 'Give each chunk an ID; require inline citations by ID; ask for exact quotes on key claims' },
              { title: 'Validate', text: 'Check cited IDs exist and the passage supports the claim (verifier model or entailment check)' },
              { title: 'Clean up', text: 'Drop or flag unsupported sentences' },
              { title: 'Show sources', text: 'Let users verify; use low temperature and refuse when evidence is missing' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the “lost in the middle” problem, and how do you mitigate it?',
      level: 'MEDIUM',
      pro: true,
      asked: 51,
      companies: ['Google', 'Meta', 'Nvidia'],
      answer: {
        summary: 'LLMs use information at the start and end of a long context better than information in the middle, so a relevant chunk buried in the middle can be ignored.',
        blocks: [
          {
            type: 'points',
            title: 'Mitigations',
            items: [
              'Retrieve fewer but better chunks (reranking)',
              'Put the most relevant chunks first and last',
              'Compress or summarise the context',
              'Split complex questions into steps',
            ],
          },
          { type: 'tip', text: 'The effect varies by model and context size. Test with your own prompts.' },
        ],
      },
    },
    {
      title: 'What is context compression in RAG?',
      level: 'MEDIUM',
      asked: 38,
      companies: ['Microsoft', 'Databricks'],
      answer: {
        summary: 'It shortens the retrieved context before generation so the prompt holds mostly useful information.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'How', items: ['Extract only the relevant sentences', 'Summarise chunks', 'Use a small model to filter passages'] },
            right: { title: 'Trade-offs', items: ['Benefit: lower cost and latency, less distraction, room for more sources', 'Risk: dropping a crucial detail', 'Risk: summarisation errors'] },
          },
          { type: 'tip', text: 'Evaluate by comparing answer quality with and without compression on your test set.' },
        ],
      },
    },
    {
      title: 'Do long-context models make RAG obsolete?',
      level: 'MEDIUM',
      pro: true,
      asked: 55,
      companies: ['Google', 'Meta', 'Amazon'],
      answer: {
        summary: 'No. They complement RAG. Long context suits a few documents; RAG gives selective, cheaper and controlled access to large corpora.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Stuffing everything in context', items: ['Expensive and slow on every query', 'Details in the middle can be missed', 'Millions of documents will not fit'] },
            right: { title: 'RAG', items: ['Selective and cheaper', 'Per-user permissions', 'Citations and freshness'] },
          },
          { type: 'tip', text: 'Common pattern: retrieve generously, rerank, pass a moderately large curated context to the long-context model.' },
        ],
      },
    },

    // ── Reliability and failure handling ──
    {
      title: 'What are the common failure modes of RAG systems?',
      level: 'MEDIUM',
      pro: true,
      asked: 59,
      companies: ['Microsoft', 'Amazon', 'Uber'],
      answer: {
        summary: 'Failures happen at four stages: ingestion, retrieval, context and generation. Inspect each stage on failing queries.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Ingestion', text: 'Bad parsing, lost tables, wrong chunk boundaries, missing or stale documents.' },
              { title: 'Retrieval', text: 'Relevant chunk not retrieved (vocabulary mismatch, poor embeddings, filters) or ranked too low.' },
              { title: 'Context', text: 'Too many or conflicting chunks, truncation, lost in the middle.' },
              { title: 'Generation', text: 'Ignores context, hallucinates beyond it, wrong format, fails to say “I don’t know”.' },
            ],
          },
          { type: 'tip', text: 'Measure retrieval and generation separately to find which stage is failing.' },
        ],
      },
    },
    {
      title: 'How do you handle conflicting or outdated documents?',
      level: 'MEDIUM',
      asked: 42,
      companies: ['Microsoft', 'Atlassian', 'Walmart'],
      answer: {
        summary: 'Track version, date and authority in metadata, favour newer and more authoritative sources, and tell the model how to resolve conflicts.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Store version, effective date and source authority as metadata',
              'Filter or boost newer, more authoritative sources at retrieval time',
              'Archive superseded documents and re-index changed ones quickly',
              'Prompt: prefer the latest, cite both, flag the discrepancy',
              'Show dates in citations so users can judge',
            ],
          },
        ],
      },
    },
    {
      title: 'What should the system do when the knowledge base cannot answer the question?',
      level: 'MEDIUM',
      asked: 46,
      companies: ['Amazon', 'PhonePe', 'Zomato'],
      answer: {
        summary: 'Detect weak evidence and say so honestly instead of guessing, then offer a useful next step.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Detect', text: 'Score thresholds, reranker confidence or an answerability check' },
              { title: 'Respond honestly', text: 'Say the information is not available' },
              { title: 'Offer alternatives', text: 'Ask a clarifying question, suggest related topics, route to a human or another source' },
              { title: 'Log it', text: 'These queries are the best signal for missing documentation' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do you handle multi-turn conversations in RAG?',
      level: 'MEDIUM',
      asked: 53,
      companies: ['Google', 'Microsoft', 'Swiggy'],
      answer: {
        summary: 'Rewrite each turn into a standalone query before retrieval, and keep memory compact.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Rewrite the turn using recent history so pronouns and references resolve',
              'Keep memory compact: recent turns plus a summary',
              'Skip retrieval if earlier context already answers the follow-up',
              'Detect topic changes and reset retrieval context',
              'Apply permissions and filters on every turn',
            ],
          },
          { type: 'tip', text: 'Example: “What about its pricing?” becomes “What is the pricing of Product X?” before it hits the vector DB.' },
        ],
      },
    },

    // ── Advanced RAG patterns ──
    {
      title: 'What is Corrective RAG (CRAG), and how does it improve reliability?',
      level: 'HARD',
      pro: true,
      asked: 36,
      companies: ['Google', 'Databricks', 'Nvidia'],
      answer: {
        summary: 'CRAG adds a quality gate between retrieval and generation, so noisy retrieval does not turn into hallucination.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Evaluate', text: 'A lightweight evaluator scores retrieved docs as correct, ambiguous or incorrect' },
              { title: 'Correct', text: 'Good: refine and keep relevant parts. Bad: discard and re-retrieve (reformulated query or web search). Ambiguous: combine both' },
              { title: 'Generate', text: 'The LLM answers from the corrected context' },
            ],
          },
          { type: 'tip', text: 'Works with black-box LLMs because the generator is unchanged. Cost: an extra evaluation step and maybe extra retrieval calls.' },
        ],
      },
    },
    {
      title: 'What is Self-RAG, and how does it differ from standard RAG?',
      level: 'HARD',
      pro: true,
      asked: 34,
      companies: ['Google', 'Meta', 'Nvidia'],
      answer: {
        summary: 'Self-RAG trains the model to decide when to retrieve and to critique its own output using special reflection tokens.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Standard RAG', items: ['Always retrieves', 'Always uses what it gets', 'Never verifies the answer'] },
            right: { title: 'Self-RAG', items: ['Retrieves only when needed', 'Judges if each passage is relevant', 'Checks the output is supported and useful'] },
          },
          { type: 'tip', text: 'Trade-off: it needs fine-tuning, so it cannot be applied directly to closed API models. CRAG-style external checks give similar benefits without modifying the LLM.' },
        ],
      },
    },
    {
      title: 'What is agentic RAG, and when is it worth the extra cost?',
      level: 'HARD',
      pro: true,
      asked: 47,
      companies: ['Microsoft', 'Amazon', 'Atlassian', 'Uber'],
      answer: {
        summary: 'An agent plans how to retrieve, picks tools, checks if results are enough and repeats until it can answer.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'What it gives you', items: ['Chooses between vector, keyword, SQL, web, APIs', 'Handles multi-hop and multi-source questions', 'Can ask clarifying questions'] },
            right: { title: 'What it costs', items: ['Higher latency and token use', 'Harder to evaluate', 'Risk of loops'] },
          },
          { type: 'tip', text: 'Cap steps and budget, log traces, and use it only when a well-tuned single-step pipeline fails on your important queries.' },
        ],
      },
    },
    {
      title: 'What is GraphRAG, and when does it outperform vector RAG?',
      level: 'HARD',
      pro: true,
      asked: 44,
      companies: ['Microsoft', 'Google', 'Databricks'],
      answer: {
        summary: 'GraphRAG builds a knowledge graph from the corpus, so it can answer relationship-heavy and “whole corpus” questions that no single chunk can.',
        blocks: [
          {
            type: 'steps',
            title: 'How it works',
            items: [
              { title: 'Extract', text: 'An LLM pulls entities and relationships into a knowledge graph' },
              { title: 'Group', text: 'Cluster the graph into communities and pre-summarise each' },
              { title: 'Query', text: 'Graph traversal for local entity questions; community summaries for global ones' },
            ],
          },
          {
            type: 'compare',
            left: { title: 'Shines on', items: ['“How is entity A connected to event B?”', '“What are the recurring themes across 500 papers?”'] },
            right: { title: 'Costs', items: ['Expensive indexing (many LLM calls)', 'Schema and entity-resolution errors', 'More maintenance on updates', 'Plain vector/hybrid is cheaper for simple lookups'] },
          },
        ],
      },
    },
    {
      title: 'How do you handle multi-hop questions in RAG?',
      level: 'HARD',
      pro: true,
      asked: 48,
      companies: ['Google', 'Amazon', 'Meta'],
      answer: {
        summary: 'Multi-hop questions need facts from several chunks, so single-shot retrieval usually fails. Break the question up or iterate.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Decomposition', text: 'LLM splits the question into sub-questions, retrieves for each, assembles the answer. Predictable, adds latency.' },
              { title: 'Iterative / agentic', text: 'Retrieve, reason, form the next query from partial answers, repeat. Flexible, slower.' },
              { title: 'Graph-based', text: 'Entities and relations in a graph, so multi-hop becomes traversal. Best for relationship-heavy domains.' },
            ],
          },
          { type: 'tip', text: 'Example: “Who is the CFO of the company that acquired Acme?” Often decomposition is enough.' },
        ],
      },
    },
    {
      title: 'What are HyDE and HyPE, and how do they differ?',
      level: 'HARD',
      pro: true,
      asked: 33,
      companies: ['Google', 'Databricks', 'Nvidia'],
      answer: {
        summary: 'Both bridge the gap between short questions and long documents. HyDE pays the cost at query time; HyPE pays it at indexing time.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'HyDE', items: ['At query time an LLM writes a hypothetical answer', 'Embed that text to find similar real passages', 'Adds an LLM call to every query'] },
            right: { title: 'HyPE', items: ['At indexing time an LLM writes questions each chunk could answer', 'Embed those so questions match question-to-question', 'No added query latency; more storage and ingestion cost'] },
          },
          { type: 'tip', text: 'For tight latency budgets, prefer HyPE or cached rewrites over query-time HyDE.' },
        ],
      },
    },
    {
      title: 'What is RAG-Fusion or multi-query retrieval?',
      level: 'MEDIUM',
      asked: 35,
      companies: ['Amazon', 'Swiggy', 'Razorpay'],
      answer: {
        summary: 'An LLM generates several variants of the query, each is retrieved separately, and the result lists are merged (commonly with reciprocal rank fusion).',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Improves recall on ambiguous or underspecified questions',
              'Cost: extra LLM and retrieval calls',
              'Latency order of techniques: cached rewrite, HyPE (offline), small-model rewrite, HyDE, multi-query, decomposition, full agentic loops',
            ],
          },
        ],
      },
    },
    {
      title: 'How would you route queries across multiple knowledge sources?',
      level: 'MEDIUM',
      asked: 41,
      companies: ['Microsoft', 'Amazon', 'Walmart'],
      answer: {
        summary: 'Use a router (rules, classifier or LLM) to pick the right index or tool per question, with a safe fallback.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Route to product docs, policy docs, SQL, web search, or no retrieval for simple chat',
              'Keep sources separate when schemas, permissions or update cycles differ; merge only when a question spans several',
              'Track routing accuracy as its own metric',
              'Fallback: search everything or ask a clarifying question',
              'Monitor which routes are used',
            ],
          },
        ],
      },
    },
    {
      title: 'How do you do RAG over structured data such as databases and spreadsheets?',
      level: 'MEDIUM',
      pro: true,
      asked: 43,
      companies: ['Databricks', 'Amazon', 'Uber'],
      answer: {
        summary: 'Use text-to-SQL for exact answers (counts, sums, filters) and semantic retrieval for descriptive questions. Never let embeddings answer an aggregation.',
        blocks: [
          {
            type: 'steps',
            title: 'Text-to-SQL safely',
            items: [
              { title: 'Give context', text: 'Schema with descriptions and examples' },
              { title: 'Restrict', text: 'Read-only role; validate: SELECT only, row limits, timeouts' },
              { title: 'Execute', text: 'Run the query' },
              { title: 'Explain', text: 'The LLM turns the result into an answer' },
            ],
          },
          { type: 'tip', text: 'Risks: wrong joins and invented columns. Validate against the schema, retry with the error message, and evaluate on question-to-SQL pairs.' },
        ],
      },
    },
    {
      title: 'What is multimodal RAG, and how do you build it?',
      level: 'HARD',
      pro: true,
      asked: 32,
      companies: ['Google', 'Meta', 'Nvidia'],
      answer: {
        summary: 'Multimodal RAG retrieves and reasons over images, tables, charts and slides as well as text.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Convert to text', text: 'OCR, captions or vision-model descriptions, table linearisation, then normal text embeddings.' },
              { title: 'Multimodal embeddings', text: 'Embed images directly with a multimodal embedding model.' },
              { title: 'Page-image retrieval', text: 'Embed whole page screenshots; pass retrieved images to a vision-capable LLM.' },
            ],
          },
          { type: 'tip', text: 'Costs and risks: heavier storage and inference, errors in extracted figures, and evaluation must include visual questions.' },
        ],
      },
    },
    {
      title: 'How can knowledge graphs be combined with text RAG?',
      level: 'HARD',
      asked: 30,
      companies: ['Microsoft', 'Google'],
      answer: {
        summary: 'Use text for detail and the graph for relationships and consistency. The main cost is maintaining the graph.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Graph-enhanced retrieval', text: 'Entity linking and relationship reasoning to expand or filter the query before text retrieval.' },
              { title: 'Structured RAG', text: 'Retrieve triples or subgraphs directly and add them to the prompt as facts.' },
              { title: 'Hybrid reasoning', text: 'Give the model both text passages and graph facts.' },
            ],
          },
          { type: 'tip', text: 'Adopt it only where relationships drive the questions. Extraction quality, entity resolution and updates are the real cost.' },
        ],
      },
    },
    {
      title: 'What is LongRAG?',
      level: 'HARD',
      asked: 28,
      companies: ['Google', 'Meta'],
      answer: {
        summary: 'LongRAG retrieves much larger units (whole documents or groups of sections) and feeds them to a long-context reader.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Benefits', items: ['Fewer, longer items to rank', 'Less chance a fragment is missed or stripped of context', 'Easier job for the retriever'] },
            right: { title: 'Costs', items: ['Needs a long-context LLM', 'Higher cost per query', 'Can bring back lost-in-the-middle'] },
          },
          { type: 'tip', text: 'Choose it when documents are coherent units and a long-context model is affordable.' },
        ],
      },
    },
    {
      title: 'How do caching and memory fit into a RAG system?',
      level: 'MEDIUM',
      asked: 39,
      companies: ['Amazon', 'Swiggy', 'Flipkart'],
      answer: {
        summary: 'Caching cuts latency and cost for repeated work; memory keeps conversation and user context. Both must be invalidated correctly.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Caching', items: ['Reuse embeddings of repeated queries', 'Cache retrieval results and popular answers', 'Semantic cache for near-duplicate questions', 'Expire on document updates; check permissions'] },
            right: { title: 'Memory', items: ['Short-term chat context kept compact', 'Long-term user facts in a separate store', 'Users can inspect and delete it'] },
          },
          { type: 'tip', text: 'Never show one user’s cached answer to another who lacks access.' },
        ],
      },
    },

    // ── Vector database internals ──
    {
      title: 'What are the main concepts in a vector database’s data model?',
      level: 'MEDIUM',
      asked: 37,
      companies: ['Databricks', 'Pinecone', 'Amazon'],
      answer: {
        summary: 'A collection holds records of ID + vector + payload, configured with a dimension, distance metric and index type.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Collection', text: 'Also called index or namespace. Holds the records.' },
              { title: 'Record', text: 'An ID, a vector, and a payload of metadata (text, source, tenant, timestamps).' },
              { title: 'Config', text: 'Vector dimension, distance metric (must match the embedding model), index type and parameters.' },
              { title: 'Operations', text: 'Upsert, delete, query by vector with metadata filters, fetch by ID; often hybrid and batch too.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do you measure whether an ANN index is accurate enough?',
      level: 'HARD',
      pro: true,
      asked: 31,
      companies: ['Google', 'Pinecone', 'Nvidia'],
      answer: {
        summary: 'Compute recall@k against exact brute-force search on real queries, then pick the cheapest setting that meets your recall target.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Baseline', text: 'Run exact (brute-force) search on a sample of real queries' },
              { title: 'Compare', text: 'Recall@k = share of the true top-k neighbours the ANN index returns' },
              { title: 'Tune', text: 'Plot recall vs latency while varying efSearch or nprobe; choose the cheapest that hits the target' },
            ],
          },
          { type: 'tip', text: 'ANN recall is not retrieval relevance. An index with 99% recall can still return irrelevant chunks if embeddings or chunking are poor.' },
        ],
      },
    },
    {
      title: 'What are the trade-offs between HNSW, IVF and disk-based indexes?',
      level: 'HARD',
      pro: true,
      asked: 46,
      companies: ['Pinecone', 'Databricks', 'Google'],
      answer: {
        summary: 'HNSW gives the best recall and latency at a memory cost. IVF is cheaper and leaner. Disk-based indexes serve huge data with little RAM.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'HNSW', text: 'Modern default (pgvector, Pinecone, Weaviate, Qdrant). Highest recall, lowest latency, steady inserts. Graph is often 1.5–3× the raw size; awkward for bulk rebuilds and deletes.' },
              { title: 'IVF / IVF-PQ', text: 'Cluster-based. Cheaper to build, more memory-efficient, lower recall at equal latency. Good for very large, mostly static data.' },
              { title: 'Disk-based (DiskANN)', text: 'Most data on SSD to serve very large sets with limited RAM, trading some latency.' },
            ],
          },
          { type: 'tip', text: 'Choose by benchmarking on your own data, filters and update pattern.' },
        ],
      },
    },
    {
      title: 'Which vector database would you choose for a new RAG project?',
      level: 'MEDIUM',
      pro: true,
      asked: 63,
      companies: ['Amazon', 'Microsoft', 'Flipkart', 'Razorpay'],
      answer: {
        summary: 'Decide by scale, change rate, filtering needs, existing stack and how much ops work you can take on. Pick the boring option that fits.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Prototype (< ~10k chunks)', text: 'An in-memory array or a library is enough.' },
              { title: 'Existing Postgres', text: 'pgvector for moderate scale.' },
              { title: 'Zero ops', text: 'A managed service such as Pinecone.' },
              { title: 'Self-host with strong filtering', text: 'Qdrant or Weaviate.' },
              { title: 'Hundreds of millions to billions', text: 'Milvus, or custom FAISS / Vespa.' },
              { title: 'Already on Elasticsearch / OpenSearch', text: 'Use its vector fields.' },
            ],
          },
          { type: 'tip', text: 'Embedding model and chunking usually matter more to quality than the database brand. Avoid lock-in.' },
        ],
      },
    },
    {
      title: 'Compare pgvector, Pinecone, Qdrant, Weaviate, Milvus, Chroma and FAISS.',
      level: 'MEDIUM',
      pro: true,
      asked: 58,
      companies: ['Amazon', 'Databricks', 'Pinecone'],
      answer: {
        summary: 'Each fits a different situation: integrated, managed, filter-strong, hybrid-native, billion-scale, prototype-friendly, or a raw library.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'pgvector', text: 'Postgres extension. One system for relational + vectors, ACID, SQL filters and joins. Limited by single-node memory/CPU at scale.' },
              { title: 'Pinecone', text: 'Fully managed, serverless-friendly, minimal ops. Closed source, cost grows with scale, less control.' },
              { title: 'Qdrant', text: 'Open-source (Rust). Strong filtered search and quantisation. Self-hosted or managed.' },
              { title: 'Weaviate', text: 'Open-source. Native hybrid (BM25 + vector), built-in vectoriser modules, strong multi-tenancy.' },
              { title: 'Milvus', text: 'Open-source, billion-scale, many index types, distributed. Heavier to operate.' },
              { title: 'Chroma', text: 'Simple and developer-friendly for prototypes and small apps.' },
              { title: 'FAISS', text: 'A library, not a database. Fast similarity search; no built-in persistence, metadata or replication.' },
            ],
          },
        ],
      },
    },
    {
      title: 'When does pgvector beat a dedicated vector database, and when does it not?',
      level: 'MEDIUM',
      asked: 45,
      companies: ['Amazon', 'Razorpay', 'PhonePe'],
      answer: {
        summary: 'pgvector wins when your data already lives in Postgres. It struggles when the index outgrows one machine or you need very high throughput.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'pgvector wins', items: ['Transactions across relational + vector data', 'One backup and security story', 'Joins and rich SQL filters', 'No new infrastructure; often fine up to a few million vectors'] },
            right: { title: 'Dedicated DB wins', items: ['Index no longer fits in one machine’s memory', 'Very high query throughput', 'Advanced filtered/hybrid search at scale', 'Scaling vectors independently of the transactional DB'] },
          },
          { type: 'tip', text: 'Practical path: start with pgvector, measure, and migrate if recall, latency or cost stop working.' },
        ],
      },
    },
    {
      title: 'How do vector databases handle metadata filtering, and why is it hard?',
      level: 'HARD',
      pro: true,
      asked: 50,
      companies: ['Pinecone', 'Databricks', 'Atlassian'],
      answer: {
        summary: 'Filters interact badly with approximate graph search. Post-filtering can return too few results; pre-filtering can break graph connectivity.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Post-filtering', items: ['Search first, filter after', 'Simple', 'Too few results when the filter is selective'] },
            right: { title: 'Pre-filtering', items: ['Restrict candidates before or during search', 'A very selective filter can break HNSW connectivity and slow queries', 'Fixes: filter-aware traversal, payload indexes, exact search over the small filtered set'] },
          },
          {
            type: 'points',
            title: 'Design tips',
            items: ['Index the fields you filter on', 'Keep filter cardinality in mind', 'Test tail latency with real filters (tenant, date, permissions)', 'Consider partitioning by the most common filter'],
          },
        ],
      },
    },
    {
      title: 'How do upserts, deletes and consistency work in vector databases?',
      level: 'HARD',
      pro: true,
      asked: 34,
      companies: ['Pinecone', 'Databricks', 'Google'],
      answer: {
        summary: 'Writes land in a log or in-memory segment first and are merged into the index later, so many systems are eventually consistent.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'A just-written vector may not appear in queries for a short window',
              'Deletes are usually soft (tombstones), reclaimed by background compaction',
              'HNSW handles deletes awkwardly; heavy churn needs periodic rebuilds or compaction',
              'Do not assume read-your-writes',
              'Make ingestion idempotent: stable IDs, upserts, content hashes',
              'Verify deleted documents are really gone for compliance',
            ],
          },
        ],
      },
    },
    {
      title: 'How do you shard and replicate a vector database?',
      level: 'HARD',
      pro: true,
      asked: 29,
      companies: ['Google', 'Amazon', 'Databricks'],
      answer: {
        summary: 'Sharding splits vectors across nodes to scale memory and writes; replication adds availability and read throughput.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Sharding', items: ['Split by hash, tenant or collection', 'Each shard searches a portion; a coordinator merges top-k (scatter-gather)', 'Scales memory and write throughput', 'Adds query fan-out latency'] },
            right: { title: 'Replication', items: ['Multiple copies for availability', 'Spread reads across replicas', 'Eventual consistency between replicas'] },
          },
          { type: 'tip', text: 'Watch shard count vs fan-out cost, rebalancing, per-shard recall (each shard must return enough candidates) and multi-region replication.' },
        ],
      },
    },
    {
      title: 'How do you estimate capacity for a vector database?',
      level: 'HARD',
      pro: true,
      asked: 40,
      companies: ['Amazon', 'Google', 'Databricks'],
      answer: {
        summary: 'Raw storage is vectors × dimensions × bytes per value, plus index overhead, replicas and headroom.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Raw size', text: '10M vectors × 1,536 dims × 4 bytes (float32) ≈ 61 GB' },
              { title: 'Index overhead', text: 'HNSW graph takes this to roughly 90–185 GB (1.5–3×) of RAM if memory-resident' },
              { title: 'Add the rest', text: 'Payload/metadata, replicas, headroom for growth, rebuilds and compaction' },
            ],
          },
          {
            type: 'points',
            title: 'Ways to shrink it',
            items: ['Scalar (INT8) or binary quantisation', 'Product quantisation', 'Lower or Matryoshka-truncated dimensions', 'Disk-based indexes', 'Re-check recall after each saving, since each one costs some accuracy'],
          },
        ],
      },
    },
    {
      title: 'How do you design multi-tenancy in a vector database?',
      level: 'HARD',
      pro: true,
      asked: 43,
      companies: ['Atlassian', 'Microsoft', 'Pinecone'],
      answer: {
        summary: 'Choose between collection-per-tenant, namespace-per-tenant, or a shared collection with a tenant filter, and always enforce the filter inside the DB query.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Collection per tenant', text: 'Strong isolation, easy deletion. Overhead grows with tenant count.' },
              { title: 'Namespace / partition per tenant', text: 'Common balance of isolation and cost.' },
              { title: 'Shared collection + tenant ID filter', text: 'Efficient for many small tenants, but filtering must be fast and well tested.' },
            ],
          },
          {
            type: 'points',
            title: 'Also consider',
            items: ['Per-tenant deletion and export (privacy requests)', 'Noisy-neighbour limits (quotas, rate limits)', 'Backups and the cost of many small indexes', 'Enforce the tenant filter in the query, never after retrieval; test cross-tenant leakage'],
          },
        ],
      },
    },
    {
      title: 'How do you benchmark a vector database for your workload?',
      level: 'HARD',
      asked: 33,
      companies: ['Databricks', 'Google', 'Nvidia'],
      answer: {
        summary: 'Use your own vectors, queries, filters and update pattern. Vendor tables rarely match your workload.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Public benchmarks (ANN-Benchmarks) help for algorithms, not for your filters or hardware',
              'Measure recall@k vs exact search, QPS, p50/p95/p99 latency under concurrent load',
              'Also measure build time, memory and disk, behaviour during writes and compaction, and cost',
              'Test failure and growth: node loss, rebalancing, 10× the data',
              'Compare at equal recall, not at default settings',
            ],
          },
        ],
      },
    },
    {
      title: 'How do you back up, migrate and recover a vector database?',
      level: 'MEDIUM',
      asked: 31,
      companies: ['Amazon', 'Databricks'],
      answer: {
        summary: 'Back up vectors and metadata, but also keep the source documents and the embedding pipeline so you can rebuild the index.',
        blocks: [
          {
            type: 'steps',
            title: 'Migration',
            items: [
              { title: 'Export', text: 'Vectors and metadata' },
              { title: 'Transform and import', text: 'Convert to the target format and bulk import' },
              { title: 'Recreate indexes', text: 'With tuned parameters' },
              { title: 'Validate', text: 'Run the same queries on both systems, compare recall and results, then switch traffic' },
            ],
          },
          { type: 'tip', text: 'Record the embedding model, version and chunking config with every index. Re-embedding millions of chunks costs time and money.' },
        ],
      },
    },
    {
      title: 'When is Elasticsearch or OpenSearch with vector fields the right choice?',
      level: 'MEDIUM',
      asked: 36,
      companies: ['Walmart', 'Flipkart', 'Amazon'],
      answer: {
        summary: 'When you already run a search stack and want keyword search, filtering, aggregations and vector search together in one system.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Why choose it', items: ['Strong keyword search and filtering', 'Aggregations and operational tooling', 'Hybrid retrieval stays in one system'] },
            right: { title: 'Trade-offs', items: ['Vector performance and index options may lag specialised DBs at very large scale', 'Tuning shards, memory and refresh needs expertise'] },
          },
          { type: 'tip', text: 'Evaluate recall, latency and cost on your data before standardising on it.' },
        ],
      },
    },
    {
      title: 'What security controls should a vector database deployment have?',
      level: 'MEDIUM',
      asked: 38,
      companies: ['Microsoft', 'Amazon', 'PhonePe'],
      answer: {
        summary: 'Standard infrastructure controls plus application-level authorisation, since embeddings themselves can leak information about the source text.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Authentication and role-based access control',
              'Network isolation (private networking, no public endpoints)',
              'Encryption in transit and at rest; audit logging',
              'Store ACL/tenant metadata with each record and filter in the query',
              'Treat the corpus as an attack surface (poisoned documents); control who can write',
              'Plan data retention, deletion and residency requirements',
            ],
          },
        ],
      },
    },

    // ── Evaluation and operations ──
    {
      title: 'What are the main RAG evaluation metrics (RAGAS), and how do faithfulness and relevance differ?',
      level: 'HARD',
      pro: true,
      asked: 61,
      companies: ['Microsoft', 'Atlassian', 'Uber'],
      answer: {
        summary: 'Faithfulness checks the answer against the context; relevancy checks the answer against the question. Together with context precision and recall they separate retrieval problems from generation problems.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Faithfulness', text: 'Are the answer’s claims supported by the retrieved context? Detects hallucination even when the answer sounds right.' },
              { title: 'Answer relevancy', text: 'Does the answer address the question? A faithful answer can still be off-topic or incomplete.' },
              { title: 'Context precision', text: 'How much retrieved context is useful, and are useful chunks ranked high?' },
              { title: 'Context recall', text: 'Does the retrieved context contain everything needed (vs a reference answer)?' },
            ],
          },
          { type: 'tip', text: 'Precision and recall point to retrieval; faithfulness and relevancy point to generation. RAGAS uses LLM judges, so calibrate them against human labels.' },
        ],
      },
    },
    {
      title: 'How do you evaluate a RAG system when you have no labeled data?',
      level: 'HARD',
      pro: true,
      asked: 47,
      companies: ['Microsoft', 'Amazon', 'Atlassian'],
      answer: {
        summary: 'Bootstrap a synthetic test set, use reference-free metrics, and replace synthetic data with real user queries as soon as you can.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Bootstrap', text: 'Sample chunks; have an LLM write realistic questions and reference answers; filter vague or leaky ones; manually review a subset' },
              { title: 'Reference-free metrics', text: 'Faithfulness and answer relevancy with LLM judges, plus programmatic checks (citations exist and match, correct format)' },
              { title: 'Go real', text: 'Collect real user queries, label a sample with domain experts, grow the set with failures' },
            ],
          },
          { type: 'tip', text: 'Synthetic data helps you start but rarely matches real user behaviour.' },
        ],
      },
    },
    {
      title: 'How do you test changes safely and catch regressions in a RAG system?',
      level: 'HARD',
      asked: 41,
      companies: ['Uber', 'Atlassian', 'Microsoft'],
      answer: {
        summary: 'Run a versioned evaluation suite on every change, then roll out gradually with online signals.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Run the suite automatically on any change to chunking, embeddings, index settings, rerankers, prompts or the LLM',
              'Block releases that drop key metrics beyond noise',
              'Compare to the previous production config with confidence intervals',
              'Keep previously fixed failures as regression tests',
              'After offline checks: shadow traffic, canary rollouts or A/B tests',
              'Online signals: thumbs up/down, re-asked questions, escalations',
            ],
          },
        ],
      },
    },
    {
      title: 'What does a latency breakdown for a RAG request look like, and how do you cut it?',
      level: 'MEDIUM',
      pro: true,
      asked: 52,
      companies: ['Amazon', 'Swiggy', 'Flipkart', 'Razorpay'],
      answer: {
        summary: 'LLM generation is usually the biggest part. Stream the answer, parallelise independent steps and cut tokens.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Query rewrite', text: '100–300 ms, if used.' },
              { title: 'Embedding', text: '20–50 ms.' },
              { title: 'Retrieval', text: '20–100 ms.' },
              { title: 'Reranking', text: '50–200 ms.' },
              { title: 'Prompt assembly', text: 'Small.' },
              { title: 'LLM generation', text: 'Usually the largest: hundreds of ms to several seconds.' },
            ],
          },
          {
            type: 'points',
            title: 'How to cut it',
            items: ['Stream the answer', 'Run independent steps in parallel', 'Cache embeddings and results', 'Use smaller models for rewriting', 'Limit reranker candidates; send fewer tokens to the LLM', 'Set a budget per stage, track p95 per stage, define fallbacks (skip reranking when slow)'],
          },
        ],
      },
    },
    {
      title: 'How do you estimate and control the cost of a RAG application?',
      level: 'MEDIUM',
      pro: true,
      asked: 49,
      companies: ['Amazon', 'Microsoft', 'Uber'],
      answer: {
        summary: 'Cost per query is query embedding + vector/keyword search + optional reranker + LLM tokens. The LLM usually dominates, driven by how many chunk tokens you send.',
        blocks: [
          {
            type: 'points',
            title: 'Reduce it by',
            items: [
              'Retrieving fewer, better chunks and compressing context',
              'Routing easy questions to smaller models',
              'Caching answers and embeddings; prompt caching for static prefixes',
              'Limiting output length',
            ],
          },
          { type: 'tip', text: 'Indexing cost is separate. Avoid re-embedding unchanged content, and track cost per resolved question, not just per request.' },
        ],
      },
    },
    {
      title: 'How do you secure a RAG application end to end?',
      level: 'HARD',
      pro: true,
      asked: 55,
      companies: ['Microsoft', 'Amazon', 'Atlassian', 'PhonePe'],
      answer: {
        summary: 'Enforce permissions in the retrieval query, defend against prompt injection, protect data, and test adversarially.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Permissions', text: 'Enforce user and tenant access in the retrieval query using metadata or namespaces. Never let the LLM decide who can see what.' },
              { title: 'Prompt injection', text: 'Treat retrieved text as untrusted data, delimit it, strip or flag instruction-like content, limit tools and actions after reading documents.' },
              { title: 'Data protection', text: 'Redact PII and secrets before indexing, encrypt, set retention rules, log retrievals for audit.' },
              { title: 'Poisoning', text: 'Control who can add documents to the knowledge base.' },
            ],
          },
          { type: 'tip', text: 'Test with adversarial prompts and cross-user probes before release.' },
        ],
      },
    },
    {
      title: 'What does a production-readiness checklist for RAG include?',
      level: 'MEDIUM',
      asked: 46,
      companies: ['Amazon', 'Microsoft', 'Uber'],
      answer: {
        summary: 'Quality, reliability, operations and governance, each with concrete items.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Quality', text: 'Labeled eval set, retrieval and generation metrics, abstention for unanswerable questions, human review of samples.' },
              { title: 'Reliability', text: 'Timeouts, retries and fallbacks per dependency, graceful degradation, rate limits, load tests.' },
              { title: 'Operations', text: 'Index freshness monitoring, ingestion alerting, versioned prompts and models, cost dashboards, request tracing with retrieved chunk IDs.' },
              { title: 'Governance', text: 'Access control, audit logs, data retention, and a feedback loop that turns complaints into new eval cases.' },
            ],
          },
        ],
      },
    },

    // ── System design ──
    {
      title: 'Design an enterprise knowledge assistant where each employee may only see documents they have permission to read.',
      level: 'HARD',
      pro: true,
      asked: 57,
      companies: ['Microsoft', 'Atlassian', 'Google', 'Amazon'],
      answer: {
        summary: 'Sync content together with its ACLs, store permission metadata on every chunk, and apply the user’s filter inside the retrieval query.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Ingestion', text: 'Connectors per source (drive, wiki, tickets) sync content with its ACL (users, groups, inheritance); change events keep content and permissions fresh' },
              { title: 'Index', text: 'Group/user permission metadata on every chunk; hybrid search with a filter on the requester’s groups inside the query; rerank only permitted candidates' },
              { title: 'Query path', text: 'Authenticate, resolve group membership, rewrite the question, retrieve with the filter, assemble context with citations, generate' },
              { title: 'Final check', text: 'Verify every cited chunk is permitted' },
            ],
          },
          {
            type: 'points',
            title: 'Risks and tests',
            items: ['Stale permissions: revoked access must apply quickly', 'Cache keys must include the permission context', 'Adversarial leakage tests', 'Audit logs of what was retrieved for whom'],
          },
        ],
      },
    },
    {
      title: 'Design a legal contract question-answering assistant with precise citations.',
      level: 'HARD',
      pro: true,
      asked: 38,
      companies: ['Microsoft', 'Google', 'Adobe'],
      answer: {
        summary: 'Layout-aware parsing, clause-level chunking, hybrid retrieval, and strict verification that every claim is backed by a cited clause.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Parse and chunk', text: 'Layout-aware parsing; chunk by clause/section; keep headings and clause numbers as metadata; preserve defined terms and cross-references (parent-child returns the surrounding section)' },
              { title: 'Retrieve', text: 'Hybrid search (exact terms and clause numbers matter), rerank, require quotes or citations with page references' },
              { title: 'Verify', text: 'Check each claim is supported by a cited clause, flag conflicts across documents, show uncertainty or a human-review path on low confidence' },
              { title: 'Evaluate', text: 'Lawyer-labeled questions, strict faithfulness tracking, strong access control and auditing' },
            ],
          },
        ],
      },
    },
    {
      title: 'Design a code search and question-answering assistant over a large repository.',
      level: 'HARD',
      pro: true,
      asked: 42,
      companies: ['Google', 'Meta', 'Atlassian', 'Microsoft'],
      answer: {
        summary: 'Index by syntax boundaries, retrieve with hybrid search and graph-aware expansion, and keep the index fresh per commit and branch.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Index', text: 'Chunk by functions and classes; file path, symbol names and docstrings as metadata; also index docs, issues and commit messages.' },
              { title: 'Retrieve', text: 'Hybrid search (identifiers need exact match), code-aware embeddings, expansion that follows references to definitions and callers; rerank; include file paths and line numbers.' },
              { title: 'Freshness', text: 'Incremental re-indexing on commits or PRs, with per-branch handling.' },
              { title: 'Safety and quality', text: 'Respect repo permissions; run generated changes through tests; evaluate on real developer questions and check cited files are correct.' },
            ],
          },
        ],
      },
    },
    {
      title: 'Design a customer support assistant that uses help-center articles and past tickets.',
      level: 'HARD',
      pro: true,
      asked: 54,
      companies: ['Swiggy', 'Zomato', 'Flipkart', 'Razorpay'],
      answer: {
        summary: 'Treat articles as authoritative and tickets as noisy supporting evidence, answer with citations, and hand off to a human when confidence is low.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Sources', text: 'Published articles (authoritative) and resolved tickets (rich but noisy); separate indexes or tags; prefer articles for policy answers' },
              { title: 'Pipeline', text: 'Classify intent, hybrid retrieval from both, rerank, answer with citations to articles; use tickets only as supporting context after removing personal data' },
              { title: 'Safeguards', text: 'Refuse when confidence is low and hand off with conversation and retrieved context; never invent policies or prices; use authenticated tool calls for account-specific questions' },
              { title: 'Measure', text: 'Deflection, resolution and escalation rates, CSAT, faithfulness, cost per resolved ticket; keep adding failures to the eval set' },
            ],
          },
        ],
      },
    },
  ],
};