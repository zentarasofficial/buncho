// Topic: RAG and Vector Databases (AI category). Copy this file to add another topic, then import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js

export const ragVectorDb = {
  name: 'RAG and Vector Databases',
  slug: 'rag-vector-db',
  questions: [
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
  ],
};