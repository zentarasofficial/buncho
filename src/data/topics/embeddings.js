// Topic: Embeddings and Retrieval (AI category). Copy this file to add another topic, then import it in ../question-data.js
export const embeddings = {
  name: 'Embeddings and Retrieval',
  slug: 'embeddings-retrieval',
  questions: [
    {
      title: 'What are embeddings, and how are they used in retrieval?',
      level: 'EASY', asked: 60, companies: ['Wipro', 'Intel', 'Airbnb', 'Visa', 'PwC', 'Mphasis', 'Bosch', 'PhonePe', 'Paytm', 'SAP', 'Oracle', 'PayPal', 'Zoho'],
      answer: {
        summary: 'An embedding is a dense vector where similar meanings land close together; retrieval returns the nearest vectors to the query.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Embed documents', text: 'Chunks are embedded once and stored' },
            { title: 'Embed the query', text: 'Use the same model at query time' },
            { title: 'Nearest neighbours', text: 'Return the closest vectors by a similarity metric' },
          ] },
          { type: 'tip', text: 'Matches meaning, not exact words: "how do I return an item" can find a refund passage. Also used for clustering, dedup, classification and recommendations.' },
        ],
      },
    },
    {
      title: 'How are text embedding models trained?',
      level: 'MEDIUM', asked: 44, companies: ['Broadcom', 'PhonePe', 'Capgemini', 'Adobe', 'Meesho', 'Mphasis', 'Amazon', 'Fortinet', 'TCS', 'HPE', 'Microsoft', 'Huawei', 'AMD', 'Twitter (X)'],
      answer: {
        summary: 'Transformer encoders trained with contrastive learning: related texts are pulled together, unrelated ones pushed apart.',
        blocks: [
          { type: 'points', title: 'Key points', items: [
            'Loss is typically InfoNCE: the matching passage is the positive, other passages in the batch are negatives',
            'Larger batches give a harder task',
            'Hard negatives (look relevant but are not) improve quality a lot',
            'Large weakly supervised web pairs first, then fine-tune on curated labeled data',
          ] },
        ],
      },
    },
    {
      title: 'What is the difference between a bi-encoder and a cross-encoder?',
      level: 'MEDIUM', asked: 58, companies: ['Juniper', 'Cloudflare', 'Broadcom', 'Arista', 'Paytm', 'Samsung', 'Nvidia', 'Cognizant', 'Nokia', 'Jio', 'F5', 'Tesla'],
      answer: {
        summary: 'Bi-encoders are fast and scalable; cross-encoders are more accurate but too slow for a whole corpus.',
        blocks: [
          { type: 'compare',
            left: { title: 'Bi-encoder', items: ['Embeds query and document independently', 'Document vectors precomputed and indexed', 'Less precise: no direct interaction'] },
            right: { title: 'Cross-encoder', items: ['Query and document go through one transformer together', 'Outputs a relevance score', 'Much more accurate, but runs per pair'] } },
          { type: 'tip', text: 'Standard pipeline: bi-encoder (plus keyword) retrieves top 20 to 100, cross-encoder reranks.' },
        ],
      },
    },
    {
      title: 'How do dense and sparse embeddings differ?',
      level: 'EASY', asked: 41, companies: ['Snowflake', 'LTIMindtree', 'Lenovo', 'ServiceNow', 'PwC', 'Akamai', 'Accenture', 'Google', 'Broadcom', 'MediaTek', 'Uber', 'Huawei', 'Intel', 'Meta'],
      answer: {
        summary: 'Dense captures meaning; sparse captures exact terms. Hybrid search combines both.',
        blocks: [
          { type: 'compare',
            left: { title: 'Dense', items: ['Short vectors, every dimension carries meaning', 'Handles semantics and paraphrases', 'Opaque; blurs IDs and rare names'] },
            right: { title: 'Sparse (BM25, TF-IDF, SPLADE)', items: ['One dimension per vocabulary term, mostly zeros', 'Exact matches, interpretable', 'Good for rare keywords'] } },
        ],
      },
    },
    {
      title: 'Cosine similarity, dot product or Euclidean distance: which should you use?',
      level: 'EASY', asked: 47, companies: ['Netflix', 'Slack', 'Google', 'LTIMindtree', 'Databricks', 'Nagarro', 'Microsoft', 'Freshworks', 'Nvidia', 'Twilio', 'Mphasis', 'MongoDB', 'F5', 'Snap', 'Lenovo'],
      answer: {
        summary: 'Use the metric the model was trained with; most text models use cosine.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Cosine', text: 'Measures only direction (angle).' },
            { title: 'Dot product', text: 'Also rewards magnitude; use when magnitude is meaningful.' },
            { title: 'Euclidean', text: 'Absolute distance.' },
            { title: 'Normalized vectors', text: 'Cosine and dot product rank identically, so an inner-product index can emulate cosine.' },
          ] },
        ],
      },
    },
    {
      title: 'How does embedding dimensionality affect retrieval, and what is Matryoshka representation learning?',
      level: 'MEDIUM', asked: 39, companies: ['Spotify', 'Capgemini', 'Flipkart', 'AMD', 'Qualcomm', 'Snowflake', 'Wipro', 'Zoom', 'Nvidia', 'Meesho', 'Cognizant', 'EY', 'Samsung'],
      answer: {
        summary: 'More dimensions give slightly better quality at higher storage and latency. Matryoshka embeddings can be truncated with little loss.',
        blocks: [
          { type: 'points', items: [
            'A 1,536-dim FP32 vector is about 6 KB',
            'Matryoshka: the first k dimensions form a good embedding on their own',
            'Truncate to 256 or 512 dims, then rerank with full vectors',
            'Choose by measuring recall on your data against storage and latency budgets',
          ] },
        ],
      },
    },
    {
      title: 'Dimensionality reduction versus quantization: how do you scale embeddings?',
      level: 'MEDIUM', asked: 37, companies: ['Akamai', 'SAP', 'Visa', 'Accenture', 'Oracle', 'JPMorgan', 'Netflix', 'HCL', 'Capgemini', 'F5', 'KPMG', 'Salesforce', 'Spotify'],
      answer: {
        summary: 'Reduction shrinks the number of values; quantization shrinks bits per value. Quantization usually keeps more quality per byte saved.',
        blocks: [
          { type: 'compare',
            left: { title: 'Dimensionality reduction', items: ['PCA, Matryoshka truncation', 'Fewer values per vector', 'May discard information or need fitting'] },
            right: { title: 'Quantization', items: ['Scalar FP32 to INT8: about 4x less memory, small loss', 'Binary (1 bit): about 32x less, faster Hamming search', 'Binary usually paired with full-precision rescoring'] } },
          { type: 'tip', text: 'The two techniques can be combined.' },
        ],
      },
    },
    {
      title: 'How do you choose an embedding model?',
      level: 'MEDIUM', asked: 52, companies: ['JPMorgan', 'Myntra', 'Microsoft', 'Snap', 'IBM', 'Honeywell', 'Morgan Stanley', 'Airtel', 'Zoho', 'Amazon', 'MongoDB', 'Databricks', 'Fortinet', 'Visa'],
      answer: {
        summary: 'Set requirements, shortlist from MTEB, then decide on your own labeled data.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Define requirements', text: 'Languages, domain, max input length, dimension, latency, cost, self-hosting and license' },
            { title: 'Shortlist', text: 'Use public leaderboards such as MTEB' },
            { title: 'Evaluate', text: 'Recall@k and MRR on your own queries and documents' },
            { title: 'Plan for change', text: 'Switching means re-embedding everything; version the choice' },
          ] },
        ],
      },
    },
    {
      title: 'What are asymmetric search and query or document prefixes?',
      level: 'EASY', asked: 30, companies: ['Shopify', 'Deloitte', 'Qualcomm', 'Atlassian', 'Dell', 'Fortinet', 'Cognizant', 'Broadcom', 'Zoho', 'Nokia', 'F5', 'Uber', 'Palo Alto Networks', 'Jio', 'Juniper'],
      answer: {
        summary: 'Queries are short and documents long, so many models expect different prefixes for each.',
        blocks: [
          { type: 'points', items: [
            'Omitting the expected prefix gives noticeably worse results',
            'Follow the model documentation for queries and documents',
            'Embed both with the same model version',
          ] },
        ],
      },
    },
    {
      title: 'What happens when the input is longer than the embedding model maximum length?',
      level: 'EASY', asked: 33, companies: ['Datadog', 'Adobe', 'Razorpay', 'KPMG', 'Ola', 'Amazon', 'Cognizant', 'PayPal', 'Slack', 'EY', 'Microsoft', 'ServiceNow', 'VMware', 'LTIMindtree'],
      answer: {
        summary: 'Most models silently truncate, so the tail of a long chunk is ignored.',
        blocks: [
          { type: 'points', items: [
            'Limits are often 512 to 8,192 tokens',
            'Very long inputs also dilute meaning into one vector',
            'Fix: chunk first, use long-context embedding models, or late chunking',
          ] },
        ],
      },
    },
    {
      title: 'How do you handle multilingual or cross-lingual retrieval?',
      level: 'MEDIUM', asked: 29, companies: ['Microsoft', 'Capgemini', 'Dell', 'Oracle', 'Akamai', 'Intel', 'Accenture', 'Jio', 'Cisco', 'Apple', 'PayPal', 'VMware', 'Paytm'],
      answer: {
        summary: 'Use a multilingual model with a shared space and evaluate each language separately.',
        blocks: [
          { type: 'points', items: [
            'A query in one language can retrieve documents in another',
            'Evaluate per language with native-speaker labels; low-resource languages vary widely',
            'Watch tokenization: some languages use many more tokens per word',
            'Fallbacks: language detection with metadata filters, or translation',
          ] },
        ],
      },
    },
    {
      title: 'When should you fine-tune an embedding model, and how?',
      level: 'HARD', pro: true, asked: 46, companies: ['Nvidia', 'Apple', 'JPMorgan', 'Siemens', 'LinkedIn', 'Arista', 'Nagarro', 'Morgan Stanley', 'Google', 'Visa', 'ServiceNow', 'Capgemini', 'Twilio'],
      answer: {
        summary: 'Only after chunking, hybrid search and reranking still leave a measured gap. It requires re-embedding the corpus.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Confirm the gap', text: 'Specialized vocabulary or relevance that general models miss' },
            { title: 'Build data', text: 'Query and passage pairs from click logs, labels or LLM-generated questions, plus hard negatives' },
            { title: 'Train', text: 'Contrastive loss with a held-out eval set' },
            { title: 'Compare', text: 'Recall and MRR against the base model, plus general tasks to catch regressions' },
          ] },
        ],
      },
    },
    {
      title: 'What can embeddings not capture well?',
      level: 'MEDIUM', asked: 43, companies: ['Twitter (X)', 'Bosch', 'Datadog', 'Texas Instruments', 'Meesho', 'GitHub', 'Zomato', 'Snowflake', 'Mphasis', 'Flipkart', 'Twilio', 'Airbnb', 'Qualcomm', 'JPMorgan', 'Intel'],
      answer: {
        summary: 'Exact identifiers, negation, numbers and multi-document reasoning.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Exact identifiers', text: 'Order numbers, error codes, versions, rare entities. Add keyword or hybrid search.' },
            { title: 'Negation and fine distinctions', text: '"Covered" versus "not covered"; numbers and precise dates.' },
            { title: 'Multi-document reasoning', text: 'Use query decomposition, reranking, structured filters and agentic retrieval.' },
          ] },
        ],
      },
    },
    {
      title: 'What is embedding drift, and how do you change embedding models without downtime?',
      level: 'HARD', pro: true, asked: 49, companies: ['Wipro', 'Samsung', 'Cloudflare', 'Texas Instruments', 'Cognizant', 'Atlassian', 'Fortinet', 'IBM', 'Visa', 'Oracle', 'Tech Mahindra', 'MongoDB', 'Juniper'],
      answer: {
        summary: 'Vectors from different models live in incompatible spaces. Migrate with a new versioned index and a safe cutover.',
        blocks: [
          { type: 'steps', items: [
            { title: 'New versioned index', text: 'Never mix models in one index' },
            { title: 'Dual-write', text: 'New documents go to both indexes' },
            { title: 'Backfill', text: 'Re-embed the corpus in the background' },
            { title: 'Evaluate', text: 'Offline and on shadow traffic' },
            { title: 'Switch reads', text: 'Keep the old index for rollback' },
          ] },
          { type: 'tip', text: 'Store the model name and version with every vector so mismatches are detectable.' },
        ],
      },
    },
    {
      title: 'What are multimodal embeddings?',
      level: 'EASY', asked: 27, companies: ['Deloitte', 'Cognizant', 'Arista', 'HCL', 'Wipro', 'Ericsson', 'Atlassian', 'Capgemini', 'IBM', 'Cloudflare', 'PayPal', 'Paytm'],
      answer: {
        summary: 'Models such as CLIP embed images and text into one shared space.',
        blocks: [
          { type: 'compare',
            left: { title: 'Uses', items: ['Image and product search', 'Matching screenshots or diagrams to documents', 'Retrieval over slides and PDFs with figures'] },
            right: { title: 'Challenges', items: ['Larger storage and compute', 'Weaker fine-grained text inside images', 'Must evaluate on realistic visual queries'] } },
        ],
      },
    },
    {
      title: 'Why does chunking strategy matter so much in RAG?',
      level: 'EASY', asked: 62, companies: ['GitHub', 'Razorpay', 'Zoom', 'Arista', 'SAP', 'GitLab', 'Deloitte', 'ServiceNow', 'Dell', 'Cloudflare', 'Ola', 'Microsoft'],
      answer: {
        summary: 'The chunk is the unit of retrieval, and chunking is often the cheapest place to gain quality.',
        blocks: [
          { type: 'compare',
            left: { title: 'Too large', items: ['Embedding blurs several topics', 'Prompt fills with noise'] },
            right: { title: 'Too small', items: ['Loses context', 'Answer split across pieces'] } },
          { type: 'tip', text: 'Good chunks are self-contained enough to read alone and focused enough to match a specific question.' },
        ],
      },
    },
    {
      title: 'What are the common chunking methods?',
      level: 'EASY', asked: 57, companies: ['Meesho', 'PhonePe', 'Spotify', 'Lenovo', 'EY', 'Mphasis', 'Morgan Stanley', 'LinkedIn', 'Zoom', 'GitHub', 'Dropbox', 'Capgemini', 'Microsoft'],
      answer: {
        summary: 'From simple fixed-size splits to semantic and document-specific approaches.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Fixed-size', text: 'Every N tokens or characters; can cut ideas in half.' },
            { title: 'Recursive', text: 'Try paragraphs, lines, sentences, then words; a strong default for plain text.' },
            { title: 'Structure-aware', text: 'Split by headings, sections, lists, HTML or Markdown.' },
            { title: 'Semantic', text: 'New chunk where meaning shifts, detected by neighbouring-sentence similarity.' },
            { title: 'Document-specific', text: 'AST for code, row or section level for tables, LLM-based for messy documents.' },
          ] },
        ],
      },
    },
    {
      title: 'How do you choose chunk size and overlap?',
      level: 'MEDIUM', asked: 66, companies: ['ServiceNow', 'Broadcom', 'LinkedIn', 'HPE', 'Bosch', 'Nokia', 'GitLab', 'Dropbox', 'Dell', 'Snowflake', 'Atlassian', 'Arista', 'Juniper', 'Microsoft', 'Zomato'],
      answer: {
        summary: 'Match the content and questions, then run a grid of sizes against labeled queries.',
        blocks: [
          { type: 'points', items: [
            'FAQ-style answers: about 200 to 400 tokens',
            'Manuals, contracts, technical docs: about 500 to 1,000 tokens or section-level',
            'Overlap often 10% to 20%, at the cost of storage and duplicate results',
            'Compare recall@k, MRR and end-to-end answer quality',
            'Stay within the embedding model max input length',
          ] },
        ],
      },
    },
    {
      title: 'What is the purpose of overlap between chunks?',
      level: 'EASY', asked: 45, companies: ['ServiceNow', 'Walmart', 'Visa', 'Twitter (X)', 'Barclays', 'Snowflake', 'Swiggy', 'Persistent', 'Uber', 'Honeywell', 'SAP', 'Myntra', 'Siemens'],
      answer: {
        summary: 'Overlap preserves context across chunk boundaries.',
        blocks: [
          { type: 'points', items: [
            'A concept near a boundary appears in both chunks, so a query can still match',
            'Too much overlap inflates the index and returns near-duplicates',
            'Too little risks losing boundary information',
            'Structure-aware splitting reduces the need for overlap',
          ] },
        ],
      },
    },
    {
      title: 'What are the pros and cons of semantic chunking?',
      level: 'MEDIUM', asked: 38, companies: ['Mphasis', 'Adobe', 'ServiceNow', 'Airtel', 'Jio', 'Tech Mahindra', 'Persistent', 'IBM', 'Red Hat', 'Wipro', 'Twitter (X)', 'Razorpay'],
      answer: {
        summary: 'Coherent chunks, but extra cost, tuning and no guaranteed win over a tuned recursive splitter.',
        blocks: [
          { type: 'compare',
            left: { title: 'Pros', items: ['Chunks follow topic boundaries', 'More coherent embeddings', 'Can help on long flowing prose'] },
            right: { title: 'Cons', items: ['Embedding pass over every sentence at indexing', 'Variable, sometimes tiny or huge chunks', 'Similarity threshold needs tuning', 'Does not always beat recursive splitting on structured docs'] } },
          { type: 'tip', text: 'Evaluate against simpler baselines on your own data before adopting it.' },
        ],
      },
    },
    {
      title: 'What are parent-child retrieval and sentence-window retrieval?',
      level: 'MEDIUM', asked: 48, companies: ['Deloitte', 'AMD', 'Arista', 'Fortinet', 'Meta', 'Walmart', 'Nokia', 'Visa', 'LinkedIn', 'JPMorgan', 'Google', 'Swiggy', 'Airbnb'],
      answer: {
        summary: 'Both separate the unit that is searched from the unit given to the LLM.',
        blocks: [
          { type: 'compare',
            left: { title: 'Parent-child (small-to-big)', items: ['Index small child chunks', 'Return the larger parent section'] },
            right: { title: 'Sentence-window', items: ['Index individual sentences', 'Return the match with neighbouring sentences'] } },
          { type: 'tip', text: 'Precise retrieval with enough context, but more complex indexing; deduplicate parents to avoid large prompts.' },
        ],
      },
    },
    {
      title: 'What is the contextual chunk header or contextual retrieval technique?',
      level: 'MEDIUM', asked: 41, companies: ['Stripe', 'Nokia', 'TCS', 'Airtel', 'Jio', 'Akamai', 'VMware', 'AMD', 'Netflix', 'Wipro', 'Cisco', 'Barclays', 'Intel', 'Apple', 'Razorpay'],
      answer: {
        summary: 'Prepend document context to each chunk before embedding so ambiguous chunks become clear.',
        blocks: [
          { type: 'points', items: [
            'Context can be the title, section headings or a short LLM-generated summary',
            'Fixes chunks like "revenue grew 3%" that do not say which company or period',
            'Cost: an LLM call per chunk at indexing (reduced with prompt caching)',
            'Gains in retrieval accuracy are often substantial',
          ] },
        ],
      },
    },
    {
      title: 'What is late chunking?',
      level: 'HARD', pro: true, asked: 31, companies: ['Samsung', 'HCL', 'Amazon', 'Adobe', 'Zoho', 'Juniper', 'Arista', 'Jio', 'IBM', 'Ericsson', 'VMware', 'Meesho'],
      answer: {
        summary: 'Embed the whole document first, then pool token embeddings per chunk span, so each chunk carries document context.',
        blocks: [
          { type: 'points', items: [
            'A long-context embedding model processes the full document',
            'Chunk embeddings come from pooling token embeddings within each span',
            'Pronouns and references keep their meaning',
            'Needs a long-context model and more compute, but no per-chunk LLM calls',
          ] },
        ],
      },
    },
    {
      title: 'How do you chunk tables, PDFs and scanned documents?',
      level: 'MEDIUM', asked: 40, companies: ['Barclays', 'Tech Mahindra', 'Infosys', 'Datadog', 'Dropbox', 'Salesforce', 'EY', 'VMware', 'TCS', 'Broadcom', 'Flipkart', 'Dell', 'GitLab', 'PwC', 'Shopify'],
      answer: {
        summary: 'Layout-aware parsing, OCR for scans, intact tables and rich metadata.',
        blocks: [
          { type: 'points', items: [
            'OCR scans; verify with spot checks and automatic checks (empty pages, garbled characters)',
            'Keep tables intact as Markdown or structured text with the header repeated',
            'For very large tables, index rows with headers or use text-to-SQL',
            'Attach captions, headings and page numbers as metadata',
            'Describe charts and images with a vision model so they become searchable',
          ] },
        ],
      },
    },
    {
      title: 'How do you chunk source code?',
      level: 'MEDIUM', asked: 36, companies: ['Siemens', 'Morgan Stanley', 'Bosch', 'ServiceNow', 'Lenovo', 'GitLab', 'Ericsson', 'Juniper', 'Amazon', 'Meta', 'Texas Instruments', 'Snap', 'Fortinet', 'PwC', 'Barclays'],
      answer: {
        summary: 'Split on syntax boundaries and include context in each chunk.',
        blocks: [
          { type: 'points', items: [
            'Use an AST or language-aware splitter (functions, classes, methods)',
            'Include file path, class and function names, imports and docstrings',
            'Consider code-specific embedding models and hybrid search',
            'Follow references such as callers and definitions',
          ] },
        ],
      },
    },
    {
      title: 'What metadata should you store with each chunk?',
      level: 'EASY', asked: 50, companies: ['SAP', 'Myntra', 'Databricks', 'Salesforce', 'HPE', 'Datadog', 'Airtel', 'Cisco', 'Huawei', 'Stripe', 'Ericsson', 'Cognizant', 'PayPal'],
      answer: {
        summary: 'Enough to filter, cite, debug, deduplicate and enforce permissions. Decide the schema before indexing at scale.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Source', text: 'Document ID and URL, title, section path, page number, chunk position.' },
            { title: 'Attributes', text: 'Language, document type, product or version, content hash.' },
            { title: 'Time', text: 'Created and updated timestamps.' },
            { title: 'Access control', text: 'Tenant, team, permission groups.' },
          ] },
        ],
      },
    },
    {
      title: 'What chunk enhancement techniques exist, and what are their pros and cons?',
      level: 'MEDIUM', asked: 35, companies: ['Nokia', 'Razorpay', 'SAP', 'Slack', 'Fortinet', 'Uber', 'Ericsson', 'Meesho', 'MongoDB', 'Intel', 'Barclays', 'LinkedIn'],
      answer: {
        summary: 'Add titles, summaries, hypothetical questions or keywords to chunks; validate each against a baseline.',
        blocks: [
          { type: 'compare',
            left: { title: 'Pros', items: ['Better match between questions and chunks', 'More robust retrieval on vague chunks'] },
            right: { title: 'Cons', items: ['Extra LLM cost and latency at indexing', 'More storage', 'Generated text can introduce errors', 'Reprocessing when documents change'] } },
          { type: 'tip', text: 'Techniques: prepend titles or summaries, index hypothetical questions, extract keywords or entities, store short summary plus full text.' },
        ],
      },
    },
    {
      title: 'How do you handle very long documents or many levels of detail?',
      level: 'HARD', pro: true, asked: 34, companies: ['Freshworks', 'Ola', 'Twitter (X)', 'Zomato', 'Red Hat', 'ServiceNow', 'HPE', 'Honeywell', 'LinkedIn', 'Amazon', 'Nagarro', 'Paytm', 'Bosch'],
      answer: {
        summary: 'Hierarchical indexing with summaries on top and detailed chunks below.',
        blocks: [
          { type: 'points', items: [
            'Find the right section first, then the right passage (RAPTOR-style tree summaries)',
            'Combine small-to-big retrieval with section-path metadata',
            'Route broad questions to summaries and specific ones to detailed chunks',
            'For one-off long documents, long-context prompting can be simpler but costs more per query',
          ] },
        ],
      },
    },
    {
      title: 'How do you deduplicate content and keep the index up to date?',
      level: 'MEDIUM', asked: 42, companies: ['GitLab', 'Amazon', 'Intel', 'Dell', 'Nvidia', 'Bosch', 'Ola', 'Adobe', 'Freshworks', 'Atlassian', 'Shopify', 'Akamai'],
      answer: {
        summary: 'Hash content, reprocess only changes, replace chunks atomically and run ingestion idempotently.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Detect duplicates', text: 'Content hash per document and chunk; MinHash or embedding similarity for near-duplicates' },
            { title: 'Process changes only', text: 'Replace old chunks atomically; delete chunks of removed documents' },
            { title: 'Ingest reliably', text: 'Queue with idempotent, retryable steps' },
            { title: 'Monitor', text: 'Track document versions and last-indexed times' },
          ] },
        ],
      },
    },
    {
      title: 'Compare keyword-based (BM25) and semantic retrieval.',
      level: 'EASY', asked: 59, companies: ['Freshworks', 'Capgemini', 'PayPal', 'Jio', 'Qualcomm', 'Dell', 'Accenture', 'Palo Alto Networks', 'Samsung', 'Flipkart', 'Nokia', 'Google', 'Arista'],
      answer: {
        summary: 'Neither dominates, so production systems usually combine them.',
        blocks: [
          { type: 'compare',
            left: { title: 'BM25', items: ['Term frequency with saturation, inverse document frequency, length normalization', 'Needs exact word matches', 'Fast, interpretable, great for names, IDs, error codes'] },
            right: { title: 'Semantic (dense)', items: ['Matches meaning through embeddings', 'Handles paraphrases and conceptual queries', 'Can miss exact tokens; harder to explain'] } },
        ],
      },
    },
    {
      title: 'How does hybrid search work, and when do you use it instead of pure semantic search?',
      level: 'MEDIUM', asked: 63, companies: ['Morgan Stanley', 'Siemens', 'Juniper', 'IBM', 'NetApp', 'PwC', 'VMware', 'Deloitte', 'Zoho', 'Meta', 'Jio', 'Goldman Sachs', 'Zomato', 'Atlassian'],
      answer: {
        summary: 'Run keyword and vector search in parallel, then merge the ranked lists.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Reciprocal rank fusion', text: 'Score = sum of 1 / (k + rank) across lists, k around 60. No score normalization needed.' },
            { title: 'Weighted sum', text: 'Normalized scores, e.g. 0.7 semantic and 0.3 keyword as a start; tune on eval data.' },
          ] },
          { type: 'tip', text: 'Prefer hybrid for identifiers, product names, acronyms, version numbers, stack traces and specialized jargon.' },
        ],
      },
    },
    {
      title: 'What is approximate nearest neighbor (ANN) search, and why is it needed?',
      level: 'MEDIUM', asked: 46, companies: ['Cloudflare', 'MediaTek', 'Wipro', 'Databricks', 'Visa', 'Nagarro', 'Google', 'Akamai', 'Red Hat', 'GitHub', 'PhonePe', 'Honeywell', 'LinkedIn', 'Twitter (X)'],
      answer: {
        summary: 'Exact search cost grows linearly with corpus size; ANN trades a little recall for big speed.',
        blocks: [
          { type: 'points', items: [
            'Brute force: perfect recall but too slow for millions of vectors',
            'ANN builds a structure (graph, clusters, compressed codes) and examines a small fraction',
            'Core trade-off: recall versus latency versus memory',
            'Recall is measured against exact search results',
            'Brute force is fine for a few hundred thousand vectors and offline evaluation',
          ] },
        ],
      },
    },
    {
      title: 'How does HNSW work, and what do M, efConstruction and efSearch control?',
      level: 'HARD', pro: true, asked: 65, companies: ['Palo Alto Networks', 'Meta', 'Airtel', 'EY', 'Cognizant', 'Snap', 'Fortinet', 'Freshworks', 'Tesla', 'Microsoft', 'VMware', 'Cisco', 'Flipkart', 'NetApp', 'Jio'],
      answer: {
        summary: 'A multi-layer graph: sparse long-range shortcuts above, dense local links below.',
        blocks: [
          { type: 'steps', title: 'Search', items: [
            { title: 'Start at the top layer', text: 'Greedily hop to closer neighbours' },
            { title: 'Drop a layer', text: 'Repeat until the bottom layer' },
            { title: 'Explore candidates', text: 'Collect nearest neighbours from the candidate list' },
          ] },
          { type: 'cards', title: 'Parameters', items: [
            { title: 'M', text: 'Links per node. Higher means better recall but more memory. Fixed at build time.' },
            { title: 'efConstruction', text: 'Candidate list while building. Higher means a better graph but slower build. Fixed at build time.' },
            { title: 'efSearch', text: 'Candidate list at query time. Higher means better recall but slower. Tunable on a live index.' },
          ] },
          { type: 'tip', text: 'Strengths: high recall, low latency, steady inserts. Weaknesses: large memory, slow bulk builds, awkward deletes.' },
        ],
      },
    },
    {
      title: 'How do IVF and product quantization (PQ) work?',
      level: 'HARD', pro: true, asked: 47, companies: ['Zomato', 'Tech Mahindra', 'Zoho', 'Cognizant', 'Adobe', 'Arista', 'Apple', 'Atlassian', 'AMD', 'Cisco', 'Cloudflare', 'Ericsson'],
      answer: {
        summary: 'IVF narrows the search to a few clusters; PQ compresses vectors into short codes. Together they scale to billions.',
        blocks: [
          { type: 'compare',
            left: { title: 'IVF', items: ['k-means clusters vectors into cells', 'Only the nprobe nearest cells are scanned', 'More probes: higher recall, higher latency', 'Recall drops near cell boundaries'] },
            right: { title: 'Product quantization', items: ['Split vector into m sub-vectors', 'Replace each with a codebook entry ID (256 entries fit one byte)', '768-dim float32 (3,072 bytes) can become about 96 bytes'] } },
          { type: 'tip', text: 'A billion 768-dim float32 vectors is about 3 TB raw versus roughly 100 GB of PQ codes. Recover recall by reranking with original vectors.' },
        ],
      },
    },
    {
      title: 'How do you choose between flat, HNSW and IVF-PQ indexes?',
      level: 'MEDIUM', asked: 53, companies: ['Goldman Sachs', 'Cognizant', 'Amazon', 'Dell', 'Salesforce', 'Arista', 'Netflix', 'Atlassian', 'Oracle', 'Microsoft', 'LinkedIn', 'Fortinet'],
      answer: {
        summary: 'Pick by data size, memory and write pattern, then benchmark on your own vectors.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Flat', text: 'Small data, exact results, simplest.' },
            { title: 'HNSW', text: 'Best recall and speed when vectors fit in RAM, steady small writes. Default for millions.' },
            { title: 'IVF-Flat / IVF-PQ', text: 'Memory is the constraint (tens of millions and up), data fairly static, some recall loss acceptable.' },
            { title: 'DiskANN, scalar or binary quantization', text: 'Extend these ideas when RAM is limited.' },
          ] },
        ],
      },
    },
    {
      title: 'You are at 0.90 recall and need 0.97 without changing the embedding model. What do you change?',
      level: 'HARD', pro: true, asked: 51, companies: ['Wipro', 'Huawei', 'Palo Alto Networks', 'AMD', 'Paytm', 'Mphasis', 'Tech Mahindra', 'Freshworks', 'Siemens', 'Cognizant', 'Samsung', 'Apple', 'Twitter (X)'],
      answer: {
        summary: 'Raise search effort, rebuild the index, reduce compression or rerank; measure against exact search after each change.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Raise query-time effort', text: 'efSearch (HNSW) or nprobe (IVF); costs latency and CPU' },
            { title: 'Rebuild the index', text: 'Higher M and efConstruction, or more cells and better training; costs memory and build time' },
            { title: 'Compress less', text: 'Or search quantized vectors and rerank with full precision' },
            { title: 'Widen and rerank', text: 'Larger k plus a cross-encoder, or add hybrid search' },
          ] },
        ],
      },
    },
    {
      title: 'What is metadata filtering, and what is the difference between pre-filtering and post-filtering?',
      level: 'HARD', pro: true, asked: 55, companies: ['Meesho', 'Google', 'Infosys', 'Samsung', 'Razorpay', 'ServiceNow', 'Goldman Sachs', 'Snap', 'Cisco', 'Snowflake', 'PayPal', 'Accenture', 'Nvidia', 'Slack', 'JPMorgan'],
      answer: {
        summary: 'Post-filtering is simple but can return too few results; pre-filtering guarantees k but can slow graph traversal.',
        blocks: [
          { type: 'compare',
            left: { title: 'Post-filtering', items: ['Vector search first, then remove non-matches', 'Simple', 'May return fewer than k, even zero'] },
            right: { title: 'Pre-filtering', items: ['Constraint applied during search', 'Guarantees k matching results', 'Can slow HNSW sharply under very selective filters'] } },
          { type: 'tip', text: 'Many systems fall back to brute force over the filtered subset when the filter is very selective. Index common filter fields and test tail latency.' },
        ],
      },
    },
    {
      title: 'What is reranking, and why use a cross-encoder?',
      level: 'MEDIUM', asked: 60, companies: ['Arista', 'Mphasis', 'Oracle', 'F5', 'Amazon', 'Uber', 'Zoho', 'Dell', 'Samsung', 'Akamai', 'Cognizant', 'AMD', 'Salesforce', 'Paytm', 'Microsoft'],
      answer: {
        summary: 'A reranker rescoring the top 20 to 100 candidates captures fine-grained relevance that independent embeddings miss.',
        blocks: [
          { type: 'steps', title: 'Typical pipeline', items: [
            { title: 'Retrieve', text: '50 candidates with hybrid search' },
            { title: 'Rerank', text: 'Cross-encoder reads query and candidate together' },
            { title: 'Pass to LLM', text: 'Top 5 to 10' },
          ] },
          { type: 'tip', text: 'Cross-encoders add tens of milliseconds per document on CPU, so run them on a small set. LLM rerankers suit cases where quality beats latency and cost.' },
        ],
      },
    },
    {
      title: 'How do you balance relevance and diversity in retrieved chunks?',
      level: 'MEDIUM', asked: 32, companies: ['Qualcomm', 'Capgemini', 'Apple', 'Accenture', 'AMD', 'Cisco', 'Akamai', 'Nokia', 'HCL', 'Juniper', 'Cloudflare', 'PayPal', 'Uber', 'Intel', 'Salesforce'],
      answer: {
        summary: 'Plain top-k returns near-duplicates. Maximal marginal relevance balances query similarity against redundancy.',
        blocks: [
          { type: 'points', items: [
            'MMR picks results iteratively: similar to the query, dissimilar to those already chosen',
            'A lambda parameter controls the balance',
            'Also: deduplicate parents, cluster results, cap chunks per source document',
          ] },
        ],
      },
    },
    {
      title: 'What query transformation techniques improve retrieval?',
      level: 'MEDIUM', asked: 54, companies: ['Broadcom', 'Myntra', 'Zoho', 'Arista', 'Salesforce', 'Siemens', 'Huawei', 'Mphasis', 'Twitter (X)', 'LTIMindtree', 'Infosys', 'Meesho', 'Wipro', 'Meta'],
      answer: {
        summary: 'Rewrite, expand, or decompose the query; apply selectively because each adds LLM cost.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Rewriting', text: 'Turn a vague conversational message into a standalone query using chat history.' },
            { title: 'Multi-query', text: 'Generate several paraphrases or sub-questions, retrieve for each, merge (often with RRF).' },
            { title: 'HyDE', text: 'LLM writes a hypothetical answer; embed it and retrieve similar documents.' },
            { title: 'Step-back and decomposition', text: 'Ask a broader question first, or split a complex one into sub-questions.' },
          ] },
          { type: 'tip', text: 'Check that each technique actually improves retrieval metrics.' },
        ],
      },
    },
    {
      title: 'What is ColBERT, and what are multi-vector retrieval and late interaction?',
      level: 'HARD', pro: true, asked: 37, companies: ['Cognizant', 'Myntra', 'Paytm', 'Tesla', 'Google', 'Visa', 'Samsung', 'Adobe', 'LinkedIn', 'Zoom', 'MongoDB', 'ServiceNow', 'Ola', 'Oracle'],
      answer: {
        summary: 'One vector per token; each query token finds its best document token and the maxima are summed (MaxSim).',
        blocks: [
          { type: 'compare',
            left: { title: 'Strengths', items: ['Near cross-encoder fine-grained matching', 'Document representations still precomputed', 'Stronger than single-vector bi-encoders, especially out-of-domain'] },
            right: { title: 'Costs', items: ['Much larger index', 'More complex serving', 'Compressed variants or use as a reranker reduce this'] } },
        ],
      },
    },
    {
      title: 'How do you choose how many chunks (top-k) to retrieve and pass to the LLM?',
      level: 'MEDIUM', asked: 56, companies: ['F5', 'AMD', 'Twitter (X)', 'Google', 'Akamai', 'Amazon', 'Intel', 'Cloudflare', 'Fortinet', 'Nvidia', 'Juniper', 'TCS', 'Tech Mahindra'],
      answer: {
        summary: 'Retrieve broadly to protect recall, then rerank and keep a small set that fits the token budget.',
        blocks: [
          { type: 'points', items: [
            'Candidate set 20 to 100, final set often 3 to 10',
            'More context raises cost and can hurt accuracy (lost in the middle)',
            'Put the best chunks first and last; avoid padding with weak matches',
            'Tune k on eval data; consider adaptive k from score gaps or thresholds',
          ] },
        ],
      },
    },
    {
      title: 'What should the system do when nothing relevant is retrieved?',
      level: 'EASY', asked: 52, companies: ['F5', 'Snowflake', 'Juniper', 'Salesforce', 'Fortinet', 'Amazon', 'ServiceNow', 'KPMG', 'Nokia', 'Zoho', 'Bosch', 'PwC'],
      answer: {
        summary: 'Detect weak evidence and avoid letting the LLM answer from nothing.',
        blocks: [
          { type: 'points', items: [
            'Use a similarity or reranker score threshold',
            'Respond "I don\'t know" or ask a clarifying question',
            'Fall back to web search or human handoff, or retry with a rewritten query',
            'Log low-confidence queries; they reveal missing documents',
          ] },
        ],
      },
    },
    {
      title: 'How do you handle follow-up questions in conversational retrieval?',
      level: 'EASY', asked: 49, companies: ['Myntra', 'HCL', 'Meta', 'Dell', 'Uber', 'Tesla', 'Twilio', 'Honeywell', 'Cisco', 'KPMG', 'Shopify', 'Tech Mahindra', 'Paytm'],
      answer: {
        summary: 'Rewrite each turn into a standalone query, then retrieve with it.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Rewrite', text: '"What about the premium plan?" becomes a full question using recent history' },
            { title: 'Retrieve', text: 'Search with the rewritten query' },
            { title: 'Generate', text: 'Give the LLM the original conversation plus retrieved context' },
          ] },
          { type: 'tip', text: 'Summarize long histories and decide when a new topic should reset retrieval context.' },
        ],
      },
    },
    {
      title: 'What is agentic or iterative retrieval, and when is it worth it?',
      level: 'MEDIUM', asked: 58, companies: ['Netflix', 'SAP', 'Nvidia', 'Visa', 'Stripe', 'Databricks', 'Airbnb', 'Myntra', 'LinkedIn', 'Barclays', 'Jio', 'IBM', 'Oracle'],
      answer: {
        summary: 'An LLM-driven loop decides what to search, evaluates results and searches again until it has enough evidence.',
        blocks: [
          { type: 'compare',
            left: { title: 'Helps with', items: ['Multi-hop questions', 'Ambiguous queries', 'Several data sources (vector, keyword, SQL)'] },
            right: { title: 'Costs', items: ['More latency and tokens', 'Harder evaluation', 'Risk of loops, so cap the number of steps'] } },
          { type: 'tip', text: 'Measure whether the accuracy gain justifies it versus a well-tuned single-step pipeline.' },
        ],
      },
    },
    {
      title: 'What are the key metrics for evaluating retrieval quality?',
      level: 'MEDIUM', asked: 70, companies: ['Airtel', 'GitLab', 'Morgan Stanley', 'Adobe', 'Ericsson', 'PwC', 'Samsung', 'Cisco', 'Wipro', 'TCS', 'Nokia', 'Salesforce'],
      answer: {
        summary: 'Recall@k matters most because the LLM cannot use what was not retrieved.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Recall@k', text: 'Share of all relevant chunks in the top k.' },
            { title: 'Precision@k', text: 'Share of the top k that is relevant; low precision wastes context.' },
            { title: 'Hit rate@k', text: 'Share of queries with at least one relevant result in the top k.' },
            { title: 'MRR', text: 'Average of 1 / rank of the first relevant result.' },
            { title: 'NDCG', text: 'Graded relevance with a discount for lower positions.' },
          ] },
          { type: 'tip', text: 'Also track latency and, for ANN indexes, recall against exact search.' },
        ],
      },
    },
    {
      title: 'How do you build a retrieval evaluation set?',
      level: 'MEDIUM', asked: 44, companies: ['Ericsson', 'Jio', 'Microsoft', 'Salesforce', 'Apple', 'Meta', 'Cisco', 'Wipro', 'F5', 'Atlassian', 'Mphasis', 'Morgan Stanley', 'KPMG', 'GitHub'],
      answer: {
        summary: 'Real queries labeled by experts, topped up with filtered synthetic questions, including hard cases.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Collect real queries', text: 'Logs, support tickets, search queries; experts mark the answering chunks' },
            { title: 'Add synthetic ones', text: 'LLM questions for sampled chunks; filter vague or leaky ones; verify a sample by hand' },
            { title: 'Include hard cases', text: 'Ambiguous, exact-identifier, multi-chunk and unanswerable questions' },
            { title: 'Version and rerun', text: 'Start with 100 to 300 queries; rerun after every pipeline change' },
          ] },
        ],
      },
    },
    {
      title: 'How do you debug poor retrieval in a RAG system?',
      level: 'HARD', pro: true, asked: 61, companies: ['Datadog', 'Zoom', 'Adobe', 'AMD', 'Myntra', 'Snap', 'LinkedIn', 'GitHub', 'Twitter (X)', 'Jio', 'PayPal', 'Bosch', 'Ola', 'Netflix', 'Twilio'],
      answer: {
        summary: 'Inspect each stage of a failing query and locate where the relevant chunk is lost.',
        blocks: [
          { type: 'cards', title: 'Where did the chunk rank?', items: [
            { title: 'Absent from the top 100', text: 'Suspect parsing, chunking, filters or the embedding model.' },
            { title: 'Around rank 30', text: 'Add hybrid search or a reranker.' },
            { title: 'Ranks well but answer is wrong', text: 'Look at prompt assembly and generation.' },
          ] },
          { type: 'tip', text: 'Fix the class of problem, add the query to the eval set as a regression test, and change one thing at a time.' },
        ],
      },
    },
    {
      title: 'Retrieval metrics look good but users get wrong answers. What do you check?',
      level: 'HARD', pro: true, asked: 53, companies: ['LinkedIn', 'Adobe', 'Capgemini', 'AMD', 'IBM', 'Databricks', 'Fortinet', 'Meesho', 'Walmart', 'Meta', 'Twitter (X)', 'Red Hat', 'PhonePe', 'Texas Instruments'],
      answer: {
        summary: 'The problem is often after retrieval: prompt assembly, generation, or a mismatched eval set.',
        blocks: [
          { type: 'points', items: [
            'Is the relevant chunk actually in the prompt (budget truncation, ordering, lost in the middle)?',
            'Are conflicting or outdated chunks also included?',
            'Grounding instructions and answer faithfulness (judge or claim-checking)',
            'Does the eval set resemble real queries?',
            'Document-level relevance can hide a missing passage; evaluate at chunk level and end to end',
          ] },
        ],
      },
    },
    {
      title: 'What is a sensible latency budget for a retrieval pipeline, and how do you cache?',
      level: 'MEDIUM', asked: 43, companies: ['Meesho', 'Amazon', 'Deloitte', 'Salesforce', 'Wipro', 'Twitter (X)', 'Slack', 'PhonePe', 'Freshworks', 'Zoho', 'Dropbox', 'GitLab', 'SAP', 'VMware'],
      answer: {
        summary: 'For a 1 to 2 second answer, generation is the largest part; retrieval stages must be small.',
        blocks: [
          { type: 'cards', title: 'Example budget', items: [
            { title: 'Query rewrite', text: '100 to 300 ms, if used.' },
            { title: 'Query embedding', text: '20 to 50 ms.' },
            { title: 'Vector and keyword search', text: '20 to 100 ms.' },
            { title: 'Reranking', text: '50 to 200 ms.' },
          ] },
          { type: 'points', title: 'Caching and speed', items: [
            'Cache embeddings of repeated queries and results for popular queries',
            'Semantic cache for near-identical questions, with care for freshness and permissions',
            'Approximate indexes, smaller k before reranking, quantization, parallel calls, streaming',
          ] },
        ],
      },
    },
    {
      title: 'How do you scale retrieval to tens of millions or billions of vectors?',
      level: 'HARD', pro: true, asked: 57, companies: ['Dropbox', 'Cognizant', 'NetApp', 'Oracle', 'Palo Alto Networks', 'Airtel', 'Huawei', 'Wipro', 'Google', 'Capgemini', 'Microsoft', 'Qualcomm'],
      answer: {
        summary: 'Start with capacity math, then compress, shard and tier.',
        blocks: [
          { type: 'tip', text: '50 million chunks of 768-dim float32 is about 154 GB raw (about 38 GB with INT8), before index overhead.' },
          { type: 'cards', items: [
            { title: 'Compression', text: 'Scalar, binary or product quantization; Matryoshka truncation.' },
            { title: 'Sharding', text: 'Scatter-gather queries across nodes, with replication for throughput and availability.' },
            { title: 'Tiered retrieval', text: 'Fast coarse search, then precise reranking with full vectors.' },
            { title: 'Disk-based indexes', text: 'When RAM is limited.' },
            { title: 'Caches and pre-filtering', text: 'Shrink the search space; monitor recall as parameters change.' },
          ] },
        ],
      },
    },
    {
      title: 'How do you handle multi-tenancy and access control in retrieval?',
      level: 'HARD', pro: true, asked: 48, companies: ['Barclays', 'Slack', 'Morgan Stanley', 'Airbnb', 'Bosch', 'MongoDB', 'Walmart', 'Capgemini', 'Zoom', 'Zomato', 'LinkedIn', 'Salesforce', 'Datadog'],
      answer: {
        summary: 'Store tenant and ACL data on every chunk and enforce it inside the search, never after generation.',
        blocks: [
          { type: 'compare',
            left: { title: 'Separate index or namespace per tenant', items: ['Strong isolation', 'More overhead', 'Good for large tenants'] },
            right: { title: 'Shared index with tenant filters', items: ['Efficient for many small tenants', 'Needs careful filter performance and testing'] } },
          { type: 'points', title: 'Also', items: [
            'Per-tenant rate limits and quotas against noisy neighbours',
            'Test for leakage across tenants',
            'Log which chunks were retrieved for audits',
          ] },
        ],
      },
    },
    {
      title: 'How do you keep the index fresh and handle deleted or outdated documents?',
      level: 'MEDIUM', asked: 39, companies: ['Siemens', 'Dropbox', 'Myntra', 'LinkedIn', 'Twilio', 'Morgan Stanley', 'Meta', 'Adobe', 'F5', 'Wipro', 'Atlassian', 'Intel', 'Razorpay', 'GitHub', 'Flipkart'],
      answer: {
        summary: 'Detect changes, re-embed only what changed, delete promptly and set freshness targets per source.',
        blocks: [
          { type: 'points', items: [
            'Change detection: content hashes, modified timestamps or source event hooks',
            'Soft-delete with a filter first if the index handles deletes poorly, then compact',
            'Store updated-at fields so retrieval can prefer recent versions',
            'Targets per source (minutes for tickets, daily for wikis); monitor index lag',
            'Handle superseded policies with versioning or effective-date filters',
          ] },
        ],
      },
    },
    {
      title: 'How do you choose a vector database?',
      level: 'MEDIUM', asked: 64, companies: ['Google', 'ServiceNow', 'Broadcom', 'Snowflake', 'Goldman Sachs', 'Red Hat', 'Amazon', 'Adobe', 'Snap', 'Infosys', 'Siemens', 'Qualcomm'],
      answer: {
        summary: 'Weigh scale, filtering, operations and cost, then benchmark with your own vectors and filters.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Purpose-built', text: 'Pinecone, Weaviate, Qdrant, Milvus.' },
            { title: 'Search engines with vectors', text: 'Elasticsearch or OpenSearch.' },
            { title: 'Database extensions', text: 'pgvector avoids an extra system at moderate scale if you already run PostgreSQL.' },
            { title: 'Libraries', text: 'FAISS, Chroma for embedded or prototype use.' },
          ] },
          { type: 'tip', text: 'Criteria: scale, latency, filtering and hybrid support, multi-tenancy, update and delete behaviour, managed versus self-hosted, cost, ecosystem. Choose specialized systems for very large scale, advanced filtering or high write throughput.' },
        ],
      },
    },
    {
      title: 'What would you monitor in production for retrieval?',
      level: 'MEDIUM', asked: 36, companies: ['TCS', 'Morgan Stanley', 'Meesho', 'Qualcomm', 'Apple', 'Datadog', 'Netflix', 'Adobe', 'Infosys', 'SAP', 'Uber', 'Myntra', 'JPMorgan', 'Zomato'],
      answer: {
        summary: 'Watch for knowledge gaps, quality drift and pipeline health.',
        blocks: [
          { type: 'points', items: [
            'Zero-result and low-score queries; distributions of top-1 similarity and reranker scores',
            'Latency percentiles per stage',
            'Quality signals: thumbs, re-asked questions, citation clicks, escalations, sampled LLM-judge review calibrated to humans',
            'Drift in query topics and languages, index freshness, ingestion failures, share of answers with sources',
          ] },
        ],
      },
    },
    {
      title: 'How do you reduce embedding and retrieval cost?',
      level: 'MEDIUM', asked: 41, companies: ['Red Hat', 'Morgan Stanley', 'Amazon', 'Wipro', 'Snowflake', 'F5', 'Airtel', 'Ola', 'Deloitte', 'IBM', 'HCL', 'Lenovo', 'Juniper', 'Oracle'],
      answer: {
        summary: 'Embed less, store less, retrieve less and cache more.',
        blocks: [
          { type: 'points', items: [
            'Batch embedding calls; cache embeddings by content hash; skip boilerplate and duplicates',
            'Smaller or truncated embeddings and quantization',
            'Cheap first-stage retrieval, rerank only top candidates',
            'Fewer, better chunks to cut LLM tokens; cache frequent queries',
            'Compare a self-hosted open-source model with a paid API at your volume',
          ] },
        ],
      },
    },
    {
      title: 'What security risks exist in retrieval, and how do you mitigate them?',
      level: 'HARD', pro: true, asked: 46, companies: ['Walmart', 'Nokia', 'Huawei', 'VMware', 'Nvidia', 'AMD', 'Tech Mahindra', 'Microsoft', 'TCS', 'Capgemini', 'Mphasis', 'Infosys', 'Ola', 'Dropbox'],
      answer: {
        summary: 'Cross-tenant leakage, indirect prompt injection and knowledge-base poisoning.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Data leakage', text: 'Enforce permissions in the retrieval query and test with adversarial users.' },
            { title: 'Indirect prompt injection', text: 'Retrieved documents may contain instructions. Treat them as untrusted, delimit them, limit tools after reading.' },
            { title: 'Knowledge-base poisoning', text: 'Control who can write, track provenance, review new content, redact secrets and personal data before indexing.' },
          ] },
        ],
      },
    },
    {
      title: 'Design the retrieval layer for a 50-million-chunk knowledge base with 50 queries per second and a 300 ms p95 retrieval budget.',
      level: 'HARD', pro: true, asked: 72, companies: ['SAP', 'Morgan Stanley', 'Airtel', 'Barclays', 'Nagarro', 'Infosys', 'Mphasis', 'Cloudflare', 'Swiggy', 'F5', 'Red Hat', 'Twitter (X)', 'Snowflake', 'Goldman Sachs', 'Datadog'],
      answer: {
        summary: 'Structure-aware ingestion, a quantized sharded HNSW index with hybrid search, reranking, caching and CI-based evaluation.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Ingestion', text: 'Structure-aware chunking, contextual headers, batched embeddings, metadata (tenant, ACL, version, timestamps) and content hashes' },
            { title: 'Index', text: 'HNSW with quantization (IVF-PQ if memory is tight), sharded and replicated, plus a keyword index' },
            { title: 'Query path', text: 'Rewrite follow-ups, hybrid retrieval with permission filters (50 to 100 candidates), cross-encoder rerank, return 5 to 10 chunks' },
            { title: 'Reliability and speed', text: 'Embedding and result caches, timeouts with fallbacks (skip reranking if slow), autoscaling, monitoring of recall, latency and cost' },
            { title: 'Evaluation', text: 'Labeled set with recall@k and MRR in CI, plus online feedback and sampled review' },
          ] },
        ],
      },
    },
  ],
};