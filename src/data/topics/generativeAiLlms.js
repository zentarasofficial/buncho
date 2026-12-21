// Topic: Generative AI and LLMs (AI category). Copy this file to add another topic, then import it in ../question-data.js
export const generativeAiLlms = {
  name: 'Generative AI and LLMs',
  slug: 'generative-ai-llms',
  questions: [
    {
      title: 'What is a large language model, and how does it generate text?',
      level: 'EASY', asked: 85, companies: ['ServiceNow', 'Cisco', 'Accenture', 'AMD', 'Google', 'Intel', 'IBM', 'Tech Mahindra', 'Cognizant', 'Arista', 'Snap', 'Zoho', 'Myntra'],
      answer: {
        summary: 'A transformer trained on huge text to predict the next token; generation repeats that prediction autoregressively.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Distribution', text: 'The model outputs a probability distribution over the vocabulary' },
            { title: 'Pick a token', text: 'Greedy or sampled' },
            { title: 'Append and repeat', text: 'Until an end-of-sequence token or length limit' },
          ] },
          { type: 'tip', text: 'Summarization, translation and reasoning emerge at scale, then instruction tuning and preference alignment shape them. LLMs predict plausible text, not verified truth, which is the root of hallucinations.' },
        ],
      },
    },
    {
      title: 'What is tokenization, and how does byte-pair encoding (BPE) work?',
      level: 'MEDIUM', asked: 70, companies: ['Snowflake', 'IBM', 'Meta', 'Flipkart', 'Google', 'Atlassian', 'Microsoft', 'Deloitte', 'NetApp', 'Nokia', 'Myntra', 'MediaTek', 'Swiggy', 'Zomato'],
      answer: {
        summary: 'Text is split into subword tokens mapped to integer IDs; BPE builds the vocabulary by merging frequent pairs.',
        blocks: [
          { type: 'points', items: [
            'BPE starts from characters or bytes and repeatedly merges the most frequent adjacent pair until the vocabulary hits a target size',
            'Common words become single tokens; rare words split into pieces',
            'Rule of thumb: 1,000 English words is about 750 tokens; code, numbers and non-English text use more',
            'Affects cost, context usage and multilingual quality; alternatives: WordPiece, SentencePiece, byte-level tokenizers',
          ] },
        ],
      },
    },
    {
      title: 'Why do LLMs struggle with counting letters or exact arithmetic?',
      level: 'MEDIUM', asked: 66, companies: ['Intel', 'Airbnb', 'Infosys', 'TCS', 'Visa', 'Wipro', 'HCL', 'Google', 'Cognizant', 'Razorpay', 'Flipkart', 'Mphasis', 'Adobe', 'Shopify', 'Spotify'],
      answer: {
        summary: 'Models see tokens, not characters, and learn arithmetic statistically rather than computing it.',
        blocks: [
          { type: 'compare',
            left: { title: 'Why', items: ['"strawberry" may be two or three chunks, so letters are not visible', 'Long multiplication and precise numbers are error-prone'] },
            right: { title: 'Fixes', items: ['Calculator or code interpreter as a tool', 'Step-by-step reasoning', 'Verify outputs programmatically'] } },
        ],
      },
    },
    {
      title: 'What are temperature, top-k and top-p sampling, and how do you choose them?',
      level: 'MEDIUM', asked: 78, companies: ['Databricks', 'PwC', 'PhonePe', 'SAP', 'Twitter (X)', 'Twilio', 'Tesla', 'MongoDB', 'Nagarro', 'GitLab', 'Honeywell', 'Spotify', 'Airbnb', 'GitHub'],
      answer: {
        summary: 'Three controls over randomness; tune one at a time.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Temperature', text: 'Rescales logits. 0 to 0.3: focused, near-deterministic (greedy at 0); 0.7 to 1.0: varied and creative.' },
            { title: 'Top-k', text: 'Keeps only the k most likely tokens, then samples.' },
            { title: 'Top-p (nucleus)', text: 'Smallest set whose cumulative probability exceeds p; adapts to model confidence.' },
          ] },
          { type: 'tip', text: 'Low for extraction, code and factual answers; higher for brainstorming and creative writing.' },
        ],
      },
    },
    {
      title: 'What are greedy decoding, beam search and sampling?',
      level: 'EASY', asked: 52, companies: ['Lenovo', 'Goldman Sachs', 'Siemens', 'Dell', 'Fortinet', 'Juniper', 'PayPal', 'JPMorgan', 'Intel', 'Persistent', 'Uber', 'Databricks'],
      answer: {
        summary: 'Three ways to turn probabilities into text, trading determinism against diversity.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Greedy', text: 'Most likely token each step. Fast and deterministic but repetitive and can miss better sequences.' },
            { title: 'Beam search', text: 'Keeps the top several partial sequences. Common in translation; bland and repetitive for open-ended text.' },
            { title: 'Sampling', text: 'Randomness via temperature, top-k or top-p for diverse, natural text. Repetition penalties and stop sequences add control.' },
          ] },
        ],
      },
    },
    {
      title: 'What is a context window, and what happens when you exceed it?',
      level: 'MEDIUM', asked: 74, companies: ['Stripe', 'Juniper', 'PwC', 'Spotify', 'Persistent', 'Amazon', 'Lenovo', 'Dropbox', 'EY', 'Nokia', 'Texas Instruments', 'Morgan Stanley', 'NetApp'],
      answer: {
        summary: 'The maximum tokens (prompt plus output) the model can process at once. Exceeding it errors or silently truncates.',
        blocks: [
          { type: 'points', items: [
            'Even inside the window, details buried in the middle can be missed ("lost in the middle")',
            'Manage with summarization, sliding windows, retrieval instead of stuffing, relevance-based pruning',
            'Attention cost and latency grow with context length',
          ] },
        ],
      },
    },
    {
      title: 'What is the difference between pretraining, fine-tuning and in-context learning?',
      level: 'EASY', asked: 72, companies: ['ServiceNow', 'Salesforce', 'Google', 'Accenture', 'KPMG', 'Ola', 'HCL', 'Atlassian', 'Amazon', 'Morgan Stanley', 'Honeywell', 'Twitter (X)', 'Airtel', 'MediaTek'],
      answer: {
        summary: 'Weights learned broadly, weights adapted narrowly, or no weight change at all.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Pretraining', text: 'Next-token prediction on a massive corpus; the expensive stage that gives general knowledge.' },
            { title: 'Fine-tuning', text: 'Further training on a smaller task or instruction dataset; changes weights.' },
            { title: 'In-context learning', text: 'Adapts from instructions and examples in the prompt; no weight updates.' },
          ] },
          { type: 'tip', text: 'Start with prompting, add retrieval for knowledge, fine-tune only for consistent style or behaviour, lower cost, or higher quality.' },
        ],
      },
    },
    {
      title: 'What causes hallucinations in LLMs, and how do you reduce them?',
      level: 'MEDIUM', asked: 88, companies: ['Palo Alto Networks', 'ServiceNow', 'Deloitte', 'Ericsson', 'Fortinet', 'Salesforce', 'AMD', 'Infosys', 'Oracle', 'Airtel', 'Nvidia', 'Uber', 'Tech Mahindra'],
      answer: {
        summary: 'Models optimize for plausible continuations, not truth. Ground, constrain and verify.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Causes', text: 'Plausibility objective, gaps or errors in training data, outdated knowledge, ambiguous prompts, pressure to answer.' },
            { title: 'Reduce', text: 'RAG with citations, lower temperature, admit uncertainty, structured outputs and tools for facts and math.' },
            { title: 'Verify', text: 'Check claims against sources, self-consistency or a verifier pass, measure unsupported-claim rate.' },
            { title: 'Product design', text: 'Show sources; let the system refuse or escalate.' },
          ] },
        ],
      },
    },
    {
      title: 'What are embeddings, and how are they used in LLM applications?',
      level: 'EASY', asked: 69, companies: ['Goldman Sachs', 'LTIMindtree', 'Airtel', 'Palo Alto Networks', 'Twilio', 'MongoDB', 'Texas Instruments', 'SAP', 'Google', 'Nvidia', 'PayPal', 'Cisco'],
      answer: {
        summary: 'Dense vectors where semantically similar texts land close together.',
        blocks: [
          { type: 'points', items: [
            'Uses: semantic search and RAG retrieval, clustering, deduplication, classification, recommendations, anomaly detection',
            'Compare with cosine similarity or dot product',
            'Pick a model for your language, domain and length limits; re-embed when you change models',
          ] },
        ],
      },
    },
    {
      title: 'What are scaling laws, and what does it mean to overtrain a model?',
      level: 'HARD', pro: true, asked: 55, companies: ['Dell', 'Airbnb', 'Cisco', 'Datadog', 'Morgan Stanley', 'Snowflake', 'HPE', 'AMD', 'Bosch', 'Siemens', 'Mphasis', 'Snap'],
      answer: {
        summary: 'Loss falls predictably with size, data and compute. Modern models deliberately train past the compute-optimal point.',
        blocks: [
          { type: 'compare',
            left: { title: 'Chinchilla result', items: ['Compute-optimal is roughly 20 training tokens per parameter', 'Many earlier models were too large and under-trained'] },
            right: { title: 'Overtraining', items: ['Far more tokens than that', 'Costs more at training time', 'Gives a smaller, cheaper-to-serve model of equal quality when inference dominates cost'] } },
        ],
      },
    },
    {
      title: 'What is a mixture-of-experts (MoE) model?',
      level: 'MEDIUM', asked: 61, companies: ['Lenovo', 'Freshworks', 'JPMorgan', 'KPMG', 'SAP', 'Airbnb', 'Persistent', 'PhonePe', 'GitHub', 'Swiggy', 'GitLab', 'Meesho', 'Flipkart', 'Dropbox', 'Arista'],
      answer: {
        summary: 'Many expert feed-forward networks per layer, with a router sending each token to only a few.',
        blocks: [
          { type: 'compare',
            left: { title: 'Benefits', items: ['Large total parameters, small active fraction per token', 'Better quality at lower per-token compute than a dense model of the same size'] },
            right: { title: 'Trade-offs', items: ['All experts must sit in memory', 'Routing needs load balancing', 'Harder training and serving'] } },
        ],
      },
    },
    {
      title: 'What are the trade-offs between open-weight and closed (API) models?',
      level: 'EASY', asked: 64, companies: ['ServiceNow', 'Myntra', 'Apple', 'Lenovo', 'Infosys', 'Databricks', 'SAP', 'Samsung', 'PwC', 'Bosch', 'Meta', 'Mphasis'],
      answer: {
        summary: 'Closed gives quality and ease; open gives control and predictable cost at scale.',
        blocks: [
          { type: 'compare',
            left: { title: 'Closed (API)', items: ['Usually strongest quality; no infrastructure', 'Per-token cost, privacy concerns, rate limits, lock-in'] },
            right: { title: 'Open-weight', items: ['Control over deployment, fine-tuning, data residency', 'You own serving, scaling, safety; may trail the frontier'] } },
          { type: 'tip', text: 'Common pattern: prototype on an API, then move high-volume or sensitive workloads to a tuned open model.' },
        ],
      },
    },
    {
      title: 'How do diffusion models and multimodal models work at a high level?',
      level: 'MEDIUM', asked: 51, companies: ['Fortinet', 'Freshworks', 'Google', 'Zoom', 'IBM', 'Meta', 'Honeywell', 'NetApp', 'KPMG', 'Atlassian', 'Datadog', 'Accenture', 'Walmart', 'VMware', 'Ola'],
      answer: {
        summary: 'Diffusion denoises step by step; multimodal LLMs feed encoded images or audio into the language model with text tokens.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Diffusion', text: 'Starts from random noise and denoises iteratively, guided by a text embedding for text-to-image.' },
            { title: 'Multimodal LLMs', text: 'A vision (or audio) encoder produces embeddings fed alongside text tokens, so one model reasons across modalities.' },
            { title: 'Challenges', text: 'Aligning modalities, higher compute and token costs, hallucinated visual details.' },
          ] },
        ],
      },
    },
    {
      title: 'What prompt engineering techniques work best in production?',
      level: 'MEDIUM', asked: 82, companies: ['Cloudflare', 'Uber', 'IBM', 'Twitter (X)', 'Lenovo', 'Honeywell', 'Atlassian', 'MongoDB', 'Amazon', 'Databricks', 'Morgan Stanley', 'Nokia', 'Netflix'],
      answer: {
        summary: 'Be explicit, show examples, separate instructions from data, and test prompts like code.',
        blocks: [
          { type: 'points', items: [
            'State role, task, audience, constraints and exact output format',
            'Few-shot examples covering edge cases and desired structure',
            'Delimiters or tags to separate instructions from untrusted data',
            'Break complex tasks into steps or chained prompts; allow "I don\'t know"',
            'Version prompts, test against an eval set and track regressions',
          ] },
        ],
      },
    },
    {
      title: 'What is the difference between zero-shot, few-shot and chain-of-thought prompting?',
      level: 'EASY', asked: 77, companies: ['Infosys', 'Cognizant', 'Snap', 'Jio', 'Zomato', 'Siemens', 'Freshworks', 'Wipro', 'PayPal', 'Ericsson', 'F5', 'Broadcom', 'Apple', 'LTIMindtree', 'GitHub'],
      answer: {
        summary: 'No examples, a few examples, or step-by-step reasoning.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Zero-shot', text: 'Instructions only.' },
            { title: 'Few-shot', text: 'A handful of input and output examples to show format and behaviour.' },
            { title: 'Chain-of-thought', text: 'Reason step by step before answering; improves multi-step math, logic and planning.' },
          ] },
          { type: 'tip', text: 'CoT adds tokens, cost and latency, and shown reasoning is not always a faithful explanation. Dedicated reasoning models do it internally.' },
        ],
      },
    },
    {
      title: 'Your chain-of-thought prompting is not improving accuracy. What do you check?',
      level: 'HARD', pro: true, asked: 49, companies: ['MongoDB', 'Zoom', 'Siemens', 'IBM', 'Amazon', 'EY', 'Flipkart', 'Microsoft', 'MediaTek', 'Tesla', 'Goldman Sachs', 'Uber'],
      answer: {
        summary: 'Check whether the task needs reasoning, whether the model is capable, and whether the real problem is knowledge or retrieval.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Does it need multi-step reasoning?', text: 'For lookups or classification CoT may add noise' },
            { title: 'Is the model capable and the guidance clear?', text: 'Use a plan or rubric rather than vague steps' },
            { title: 'Is the error missing knowledge or bad retrieval?', text: 'Then fix the context, not the prompt' },
            { title: 'Try alternatives', text: 'Few-shot with worked reasoning, self-consistency voting, tools for calculation, a verification step' },
          ] },
        ],
      },
    },
    {
      title: 'How do you get reliable structured output from an LLM?',
      level: 'MEDIUM', asked: 75, companies: ['Dell', 'HCL', 'Juniper', 'Qualcomm', 'Amazon', 'Huawei', 'Airtel', 'Jio', 'IBM', 'Cisco', 'Atlassian', 'VMware', 'Deloitte', 'Zoho'],
      answer: {
        summary: 'Constrain generation, validate every response and retry with the error.',
        blocks: [
          { type: 'points', items: [
            'JSON mode or schema-constrained output forces valid JSON; function calling returns a name plus schema-matching arguments',
            'Validate with a schema library such as Pydantic; retry with the validation error fed back',
            'Keep schemas simple with field descriptions and enums; use low temperature',
            'Use constrained decoding when you need a guarantee',
          ] },
        ],
      },
    },
    {
      title: 'How do you optimize prompts for cost and latency?',
      level: 'MEDIUM', asked: 58, companies: ['Bosch', 'Tesla', 'Zoom', 'KPMG', 'Oracle', 'Arista', 'F5', 'Airtel', 'Zomato', 'Salesforce', 'Swiggy', 'Uber', 'Microsoft', 'Siemens', 'Nvidia'],
      answer: {
        summary: 'Send fewer tokens, cache repeated work and route to the smallest capable model.',
        blocks: [
          { type: 'points', items: [
            'Trim the system prompt and redundant examples; measure tokens, not characters',
            'Prompt caching for long static prefixes; cache repeated responses; route simple tasks to smaller models',
            'Cap output length, ask for concise formats, stream for perceived speed, parallelize independent calls',
            'Retrieve fewer but better chunks',
          ] },
        ],
      },
    },
    {
      title: 'Explain the architecture of a RAG system and its key components.',
      level: 'MEDIUM', asked: 90, companies: ['Myntra', 'Barclays', 'Salesforce', 'Nvidia', 'Mphasis', 'Dropbox', 'Shopify', 'Ericsson', 'AMD', 'Nokia', 'SAP', 'MongoDB'],
      answer: {
        summary: 'Index documents, retrieve relevant chunks, and generate a grounded answer.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Indexing', text: 'Load, clean and chunk documents; embed; store vectors with metadata (plus optional keyword index)' },
            { title: 'Retrieval', text: 'Embed the query, similarity or hybrid search with metadata filters, optional rerank' },
            { title: 'Generation', text: 'Prompt with the question and top chunks; answer only from context and cite sources' },
            { title: 'Around it', text: 'Evaluation, monitoring, access control, caching, index refresh as documents change' },
          ] },
        ],
      },
    },
    {
      title: 'When would you choose RAG, fine-tuning or long-context prompting?',
      level: 'MEDIUM', asked: 83, companies: ['Microsoft', 'Snowflake', 'Nagarro', 'Morgan Stanley', 'Nokia', 'Bosch', 'JPMorgan', 'Visa', 'Paytm', 'Cloudflare', 'Honeywell', 'Amazon', 'Airtel', 'Huawei'],
      answer: {
        summary: 'RAG for knowledge, fine-tuning for behaviour, long context for small one-off document sets.',
        blocks: [
          { type: 'cards', items: [
            { title: 'RAG', text: 'Large, private or often-changing knowledge; citations and access control; cheapest way to add facts.' },
            { title: 'Fine-tuning', text: 'Style, format, domain reasoning, tool-use patterns, or distilling into a smaller model. Poor for fast-changing facts.' },
            { title: 'Long context', text: 'Small or one-off document sets. Costs more per request, adds latency, middle details can be missed.' },
          ] },
          { type: 'tip', text: 'They combine. Start with the cheapest option and measure.' },
        ],
      },
    },
    {
      title: 'How do you choose an embedding model and a vector database?',
      level: 'MEDIUM', asked: 67, companies: ['Amazon', 'Lenovo', 'Snap', 'MediaTek', 'Huawei', 'Databricks', 'Intel', 'Ola', 'VMware', 'Oracle', 'Spotify', 'Adobe'],
      answer: {
        summary: 'Benchmark on your own queries and pick infrastructure for scale, filtering and operations.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Embedding model', text: 'Match language and domain; check dimension, max input length; test on your own labeled queries.' },
            { title: 'Vector database', text: 'Scale, latency, filtering, hybrid search, operational burden, cost (Pinecone, Weaviate, Qdrant, pgvector, FAISS, Chroma).' },
            { title: 'ANN indexes', text: 'HNSW: graph, fast and accurate, memory-heavy. IVF: clusters, optional quantization. Trade a little recall for big speed.' },
          ] },
          { type: 'tip', text: 'Plan for re-indexing when you change models, and for deleting or updating documents.' },
        ],
      },
    },
    {
      title: 'What are hybrid search and reranking, and why do they help?',
      level: 'MEDIUM', asked: 71, companies: ['Dropbox', 'Capgemini', 'Adobe', 'Samsung', 'Arista', 'Salesforce', 'Qualcomm', 'ServiceNow', 'Akamai', 'VMware', 'Airbnb', 'EY'],
      answer: {
        summary: 'Hybrid merges keyword and vector search; a reranker rescoring top candidates boosts precision.',
        blocks: [
          { type: 'points', items: [
            'Vector search captures meaning but can miss names, IDs and error codes; BM25 catches those',
            'Merge rankings, e.g. with reciprocal rank fusion',
            'A cross-encoder rescoring the top 20 to 50 reads query and chunk together, at extra latency',
            'Together they usually give a large quality gain for modest complexity',
          ] },
        ],
      },
    },
    {
      title: 'What advanced RAG techniques do you know?',
      level: 'HARD', pro: true, asked: 63, companies: ['Texas Instruments', 'Salesforce', 'Wipro', 'Deloitte', 'Ola', 'Cloudflare', 'F5', 'ServiceNow', 'JPMorgan', 'NetApp', 'VMware', 'MongoDB', 'Nagarro', 'Juniper', 'Flipkart'],
      answer: {
        summary: 'Smarter queries, smarter chunks, self-correcting retrieval and graph-based context.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Query transformation', text: 'Standalone rewrites, multiple query variants, HyDE (embed a hypothetical answer).' },
            { title: 'Better chunking', text: 'Structure-aware splits, parent-child retrieval, metadata enrichment.' },
            { title: 'Corrective and agentic RAG', text: 'Grade retrieved results, re-query or search the web when weak, let an agent decide when and what to retrieve.' },
            { title: 'Graph RAG and compression', text: 'Relationship-heavy data; compress or reorder context before generation.' },
          ] },
        ],
      },
    },
    {
      title: 'How do you evaluate a RAG system?',
      level: 'HARD', pro: true, asked: 80, companies: ['Snap', 'Ericsson', 'Intel', 'Deloitte', 'AMD', 'PayPal', 'Jio', 'F5', 'Myntra', 'LinkedIn', 'Huawei', 'Uber', 'Capgemini', 'Spotify', 'Goldman Sachs'],
      answer: {
        summary: 'Evaluate retrieval and generation separately so you know which stage fails.',
        blocks: [
          { type: 'compare',
            left: { title: 'Retrieval', items: ['recall@k, precision@k, MRR or NDCG', 'Context precision and context recall'] },
            right: { title: 'Generation', items: ['Faithfulness to retrieved context', 'Answer relevance', 'Correctness against reference answers (RAGAS automates with LLM judges)'] } },
          { type: 'tip', text: 'Build a golden set from real questions, calibrate LLM-as-judge against human review, track regressions on every change, and add online signals like thumbs and escalations.' },
        ],
      },
    },
    {
      title: 'Your AI system works in English but fails in other languages. How do you fix it?',
      level: 'MEDIUM', asked: 46, companies: ['Amazon', 'Ericsson', 'Myntra', 'Goldman Sachs', 'Airbnb', 'Nvidia', 'Zoom', 'Jio', 'Lenovo', 'Tesla', 'Zomato', 'KPMG', 'NetApp', 'TCS', 'Texas Instruments'],
      answer: {
        summary: 'Use multilingual embeddings, check tokenization and evaluate per language.',
        blocks: [
          { type: 'points', items: [
            'Multilingual embedding model so queries and documents share one vector space',
            'Some languages use many more tokens per word, hurting cost and context budget',
            'Native-speaker labeled test sets per language; few-shot examples or fine-tuning if quality lags',
            'Translation as a stopgap; make prompts and guardrails work in each language',
          ] },
        ],
      },
    },
    {
      title: 'How do you handle messy documents such as PDFs with tables, scans and images in RAG?',
      level: 'MEDIUM', asked: 59, companies: ['Broadcom', 'F5', 'Mphasis', 'Akamai', 'Nvidia', 'Airtel', 'Meta', 'Paytm', 'KPMG', 'Atlassian', 'Visa', 'Adobe', 'Microsoft'],
      answer: {
        summary: 'Layout-aware parsing and OCR, intact tables, described figures, and quality checks, because bad parsing silently ruins retrieval.',
        blocks: [
          { type: 'points', items: [
            'OCR scans; keep tables intact as Markdown or structured text; attach captions and headings as metadata',
            'Use a vision model to describe charts and figures and index the descriptions',
            'Validate parsing with spot checks and automatic checks (empty pages, garbled text)',
          ] },
        ],
      },
    },
    {
      title: 'When should you fine-tune an LLM instead of prompting it, and what is the difference between full and parameter-efficient fine-tuning?',
      level: 'MEDIUM', asked: 79, companies: ['PwC', 'Deloitte', 'Ericsson', 'Wipro', 'Uber', 'AMD', 'Airtel', 'Jio', 'Microsoft', 'Meesho', 'ServiceNow', 'Twitter (X)', 'SAP', 'Shopify'],
      answer: {
        summary: 'Fine-tune when prompting and retrieval are not enough; prefer PEFT for cost and flexibility.',
        blocks: [
          { type: 'points', title: 'When to fine-tune', items: [
            'Consistent style or output format, domain-specific behaviour, lower latency and cost via a smaller model, lots of good examples',
            'Not for fast-changing facts; use retrieval',
          ] },
          { type: 'compare',
            left: { title: 'Full fine-tuning', items: ['Updates all weights', 'Highest capacity', 'Heavy GPU memory, large checkpoints, more forgetting'] },
            right: { title: 'Parameter-efficient (LoRA, adapters, prefix tuning)', items: ['Small number of trainable parameters', 'Far lower cost', 'Swappable task-specific adapters'] } },
        ],
      },
    },
    {
      title: 'How does LoRA work, and what is QLoRA?',
      level: 'HARD', pro: true, asked: 86, companies: ['Airtel', 'Paytm', 'HPE', 'Morgan Stanley', 'Nagarro', 'JPMorgan', 'Stripe', 'SAP', 'ServiceNow', 'MediaTek', 'Amazon', 'Zomato'],
      answer: {
        summary: 'LoRA learns a low-rank update on frozen weights; QLoRA does it on a 4-bit quantized base.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Freeze weights', text: 'Pretrained weights stay fixed' },
            { title: 'Learn a low-rank update', text: 'Product of two small matrices with rank r (commonly 8 to 64), scaled by alpha, on selected matrices (often attention projections)' },
            { title: 'Train only those', text: 'Memory and compute drop sharply' },
            { title: 'Deploy', text: 'Merge into the base or keep as separate adapters' },
          ] },
          { type: 'tip', text: 'QLoRA keeps the frozen base quantized to 4-bit while training adapters in higher precision, so large models fine-tune on one GPU. Higher rank means more capacity but more overfitting risk.' },
        ],
      },
    },
    {
      title: 'How much data do you need for supervised fine-tuning, and what matters most?',
      level: 'EASY', asked: 60, companies: ['Cisco', 'Zoho', 'HCL', 'Netflix', 'PayPal', 'Zomato', 'Juniper', 'Apple', 'IBM', 'MediaTek', 'Swiggy', 'Ericsson', 'GitLab', 'Shopify', 'Wipro'],
      answer: {
        summary: 'Quality and diversity matter more than quantity.',
        blocks: [
          { type: 'points', items: [
            'A few hundred to a few thousand clean examples often suffice for style and format; harder skills need more',
            'Match the real prompt format, cover edge cases, keep outputs consistent and correct (noisy labels teach mistakes)',
            'Hold out a validation set, check duplicates and leakage with eval data, compare against a strong prompting baseline',
          ] },
        ],
      },
    },
    {
      title: 'What is RLHF, and what are its stages?',
      level: 'HARD', pro: true, asked: 84, companies: ['Wipro', 'Razorpay', 'Zoom', 'PayPal', 'Myntra', 'Persistent', 'Morgan Stanley', 'Datadog', 'Fortinet', 'GitHub', 'Ola', 'Oracle', 'Amazon'],
      answer: {
        summary: 'SFT, then a reward model from human rankings, then PPO against that reward with a KL penalty.',
        blocks: [
          { type: 'steps', items: [
            { title: 'SFT', text: 'Train on high-quality instruction and response examples' },
            { title: 'Reward model', text: 'Humans rank several responses per prompt; a model learns to predict the preference as a score' },
            { title: 'RL (PPO)', text: 'Maximize reward, with a KL penalty to stay close to the SFT model' },
          ] },
          { type: 'tip', text: 'Risks: reward hacking, instability, and the cost of good preference data.' },
        ],
      },
    },
    {
      title: 'What is DPO, and how does it differ from RLHF with PPO?',
      level: 'HARD', pro: true, asked: 78, companies: ['Amazon', 'Ericsson', 'Akamai', 'Juniper', 'AMD', 'Microsoft', 'Qualcomm', 'Flipkart', 'Infosys', 'Netflix', 'Tech Mahindra', 'Cisco', 'Zoho'],
      answer: {
        summary: 'DPO trains directly on preference pairs with a classification-style loss, no reward model and no RL loop.',
        blocks: [
          { type: 'compare',
            left: { title: 'DPO', items: ['(prompt, chosen, rejected) pairs', 'Raises likelihood of chosen vs rejected relative to a frozen reference; beta controls drift', 'Simpler, more stable, cheaper'] },
            right: { title: 'PPO-style', items: ['Needs a reward model and RL loop', 'Can still win with a good reward signal, e.g. verifiable rewards for math and code'] } },
          { type: 'tip', text: 'Data: two responses per prompt, labeled by humans or a strong-model judge; filter noisy pairs.' },
        ],
      },
    },
    {
      title: 'Your fine-tuned model got worse at other tasks. What happened, and how do you prevent it?',
      level: 'MEDIUM', asked: 65, companies: ['JPMorgan', 'Visa', 'Huawei', 'Nvidia', 'Razorpay', 'Capgemini', 'Deloitte', 'Texas Instruments', 'Meesho', 'Zomato', 'PhonePe', 'Arista', 'Flipkart'],
      answer: {
        summary: 'Catastrophic forgetting: updating toward new data erased some prior knowledge.',
        blocks: [
          { type: 'points', items: [
            'Reduce with LoRA or other PEFT, lower learning rate, fewer epochs',
            'Mix in general instruction data (replay); regularize toward the base model',
            'Evaluate on a broad regression suite (general capabilities, safety, core tasks) and keep the base model as a fallback',
          ] },
        ],
      },
    },
    {
      title: 'How do you avoid overfitting during fine-tuning?',
      level: 'EASY', asked: 57, companies: ['Tech Mahindra', 'SAP', 'LTIMindtree', 'GitLab', 'Amazon', 'Myntra', 'PwC', 'Ericsson', 'Twitter (X)', 'Wipro', 'Microsoft', 'Tesla', 'Siemens', 'HCL'],
      answer: {
        summary: 'Watch validation loss and keep training light.',
        blocks: [
          { type: 'points', items: [
            'Stop early when validation loss rises even if training loss falls',
            'Fewer epochs (often 1 to 3), small learning rate, LoRA with moderate rank, weight decay, dropout',
            'More data diversity, remove near-duplicates, test with differently phrased prompts',
          ] },
        ],
      },
    },
    {
      title: 'What is model distillation?',
      level: 'EASY', asked: 54, companies: ['Infosys', 'Juniper', 'Nokia', 'Huawei', 'AMD', 'Akamai', 'Oracle', 'Amazon', 'Salesforce', 'Meta', 'IBM', 'Stripe', 'Microsoft', 'Flipkart'],
      answer: {
        summary: 'A smaller student imitates a larger teacher, giving much of its quality at a fraction of latency and cost.',
        blocks: [
          { type: 'points', items: [
            'Targets are the teacher\'s outputs (text or probability distributions)',
            'Widely used to create small task-specific models',
            'Check licensing terms for using model outputs as training data; evaluate the student on real tasks',
          ] },
        ],
      },
    },
    {
      title: 'What is perplexity, and what are its limits?',
      level: 'MEDIUM', asked: 48, companies: ['GitLab', 'Freshworks', 'Mphasis', 'Airbnb', 'SAP', 'F5', 'Bosch', 'AMD', 'Goldman Sachs', 'Razorpay', 'Cloudflare', 'Cisco', 'Siemens', 'Tesla'],
      answer: {
        summary: 'Exponential of the average negative log-likelihood per token; lower is better.',
        blocks: [
          { type: 'compare',
            left: { title: 'Useful for', items: ['Comparing language models on the same data and tokenizer', 'Monitoring pretraining', 'Intuition: how many equally likely next tokens'] },
            right: { title: 'Limits', items: ['Does not measure helpfulness, accuracy, safety or instruction following', 'Not comparable across different tokenizers'] } },
        ],
      },
    },
    {
      title: 'How do you evaluate an LLM on open-ended generation tasks?',
      level: 'HARD', pro: true, asked: 73, companies: ['SAP', 'Mphasis', 'Honeywell', 'ServiceNow', 'Siemens', 'EY', 'Databricks', 'Amazon', 'Huawei', 'NetApp', 'Broadcom', 'Accenture', 'Intel', 'Airtel'],
      answer: {
        summary: 'Combine programmatic checks, rubric-based LLM judges, human review and a custom eval set; treat public benchmarks as rough signals.',
        blocks: [
          { type: 'points', items: [
            'Exact-match or programmatic checks where verifiable; task-specific metrics; LLM-as-judge with an explicit rubric; human review of a sample',
            'MMLU, HumanEval, GSM8K can be contaminated and may not match your use case',
            'Custom eval set from real queries, with failure cases and adversarial prompts; track regressions across model, prompt and retrieval versions',
            'Pair offline evaluation with online signals: ratings, task completion, escalation rates',
          ] },
        ],
      },
    },
    {
      title: 'What are the biases of LLM-as-judge evaluation, and how do you mitigate them?',
      level: 'HARD', pro: true, asked: 56, companies: ['ServiceNow', 'Airtel', 'Adobe', 'Amazon', 'Nokia', 'Salesforce', 'PayPal', 'Akamai', 'Intel', 'Paytm', 'Atlassian', 'LTIMindtree', 'Huawei', 'TCS'],
      answer: {
        summary: 'Position, verbosity and self-preference bias, plus rubric sensitivity.',
        blocks: [
          { type: 'compare',
            left: { title: 'Biases', items: ['Position bias (first or last answer)', 'Verbosity bias (longer wins)', 'Self-preference (own style)', 'Sensitivity to rubric wording'] },
            right: { title: 'Mitigations', items: ['Swap or randomize order and average', 'Clear rubrics with examples; reasoning before the score', 'A strong judge different from the tested model', 'Calibrate against human labels; humans for high stakes'] } },
        ],
      },
    },
    {
      title: 'How would you build an evaluation set for an LLM product from scratch?',
      level: 'MEDIUM', asked: 68, companies: ['Goldman Sachs', 'Spotify', 'Lenovo', 'Zoho', 'MongoDB', 'Nvidia', 'HCL', 'Dropbox', 'ServiceNow', 'LTIMindtree', 'Google', 'Apple'],
      answer: {
        summary: 'Collect realistic inputs, define success criteria per case, start small and grow with production failures.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Collect inputs', text: 'Logs, support tickets, expert questions: common, edge, ambiguous and adversarial' },
            { title: 'Define success per case', text: 'Reference answer, checklist or rubric, required sources, or a programmatic assertion' },
            { title: 'Start small', text: '50 to 200 carefully labeled cases, versioned; add production failures over time' },
            { title: 'Automate', text: 'Run on every prompt, model or retrieval change and block regressions' },
          ] },
        ],
      },
    },
    {
      title: 'What is an AI agent, and how is it different from a chatbot or a fixed workflow?',
      level: 'EASY', asked: 87, companies: ['Mphasis', 'Accenture', 'Capgemini', 'Nvidia', 'Uber', 'Broadcom', 'Microsoft', 'Akamai', 'Jio', 'Amazon', 'Palo Alto Networks', 'Meta'],
      answer: {
        summary: 'An agent uses an LLM to decide its own next steps in a loop; a chatbot responds, a workflow follows coded steps.',
        blocks: [
          { type: 'points', items: [
            'Core pattern: a loop such as ReAct (reason, act, observe) with memory, tools and stop conditions',
            'Prefer a simple workflow when steps are known',
            'Agents cost more, are slower and harder to test; use them when the path genuinely varies',
          ] },
        ],
      },
    },
    {
      title: 'How does tool (function) calling work under the hood?',
      level: 'MEDIUM', asked: 81, companies: ['Cisco', 'Intel', 'Accenture', 'GitHub', 'Fortinet', 'VMware', 'Broadcom', 'AMD', 'Capgemini', 'Mphasis', 'Cognizant', 'Netflix'],
      answer: {
        summary: 'The model sees tool descriptions and returns a structured call; your application does the executing.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Describe tools', text: 'Name, description and JSON schema for arguments' },
            { title: 'Model requests a call', text: 'Returns function name plus arguments instead of final text' },
            { title: 'App runs it', text: 'Validate arguments, check permissions, run the tool, send back a tool message' },
            { title: 'Continue', text: 'The model may call more tools until it writes the final answer' },
          ] },
          { type: 'tip', text: 'The model never executes anything, so validation, authorization and error handling are the application\'s job.' },
        ],
      },
    },
    {
      title: 'A tool call fails. What should the agent see?',
      level: 'MEDIUM', asked: 52, companies: ['LinkedIn', 'Arista', 'Amazon', 'Airtel', 'Red Hat', 'Deloitte', 'Texas Instruments', 'JPMorgan', 'AMD', 'Microsoft', 'Adobe', 'Stripe', 'Persistent', 'Broadcom', 'PhonePe'],
      answer: {
        summary: 'A clear, actionable error as the tool result, not a crashed loop or raw stack trace.',
        blocks: [
          { type: 'compare',
            left: { title: 'Retryable', items: ['Timeouts, rate limits', 'Retry with backoff'] },
            right: { title: 'Permanent', items: ['Bad arguments, no permission', 'Agent corrects or stops'] } },
          { type: 'tip', text: 'Cap retries; for long-running actions return a handle the agent polls instead of calling again.' },
        ],
      },
    },
    {
      title: 'What is the Model Context Protocol (MCP), and when would you use it instead of native function calling?',
      level: 'MEDIUM', asked: 76, companies: ['Adobe', 'LinkedIn', 'Morgan Stanley', 'Meesho', 'Google', 'Airtel', 'Salesforce', 'Meta', 'MediaTek', 'Accenture', 'Arista', 'Akamai', 'PayPal', 'Netflix', 'F5'],
      answer: {
        summary: 'MCP is a standard for exposing tools, resources and prompts from servers to any compatible client.',
        blocks: [
          { type: 'compare',
            left: { title: 'MCP', items: ['Reusable, shareable integrations (databases, SaaS apps, file systems)', 'Lets users plug in their own tools'] },
            right: { title: 'Native function calling', items: ['Simpler for a few tools inside one application'] } },
          { type: 'tip', text: 'Treat MCP servers as an attack surface: authenticate, least privilege, be careful with untrusted servers and tool descriptions.' },
        ],
      },
    },
    {
      title: 'When would you use multiple agents instead of one?',
      level: 'MEDIUM', asked: 66, companies: ['Microsoft', 'GitHub', 'Datadog', 'Cisco', 'AMD', 'LinkedIn', 'Twitter (X)', 'KPMG', 'VMware', 'Snowflake', 'Slack', 'ServiceNow', 'PwC', 'Meta'],
      answer: {
        summary: 'Start with one agent plus tools; split when roles, permissions, context size or parallelism demand it.',
        blocks: [
          { type: 'points', items: [
            'Split for different instructions, tools or permissions; context that would overflow; parallel specialists',
            'Patterns: orchestrator calling specialists as tools (keeps the final answer and shared guardrails) or handoffs',
            'Costs: more tokens, harder debugging, compounding errors; trace under one request ID and evaluate end-to-end success',
          ] },
        ],
      },
    },
    {
      title: 'How do you give an agent memory?',
      level: 'MEDIUM', asked: 57, companies: ['Goldman Sachs', 'LinkedIn', 'PwC', 'Jio', 'Nvidia', 'Uber', 'Stripe', 'Honeywell', 'Lenovo', 'Akamai', 'Microsoft', 'Morgan Stanley'],
      answer: {
        summary: 'Short-term context, long-term external storage, and durable task state.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Short-term', text: 'Conversation context; trim or summarize as it grows.' },
            { title: 'Long-term', text: 'Facts, preferences and past outcomes in a database or vector store, retrieved when relevant.' },
            { title: 'Task state', text: 'Plan, completed steps and decisions in a durable store so the agent can resume after failure.' },
          ] },
          { type: 'tip', text: 'Let users view, correct and delete what is remembered.' },
        ],
      },
    },
    {
      title: 'How do you stop an agent from looping forever or running up costs?',
      level: 'MEDIUM', asked: 62, companies: ['Huawei', 'Cloudflare', 'Tech Mahindra', 'Datadog', 'Slack', 'Amazon', 'EY', 'KPMG', 'Paytm', 'Fortinet', 'MongoDB', 'Atlassian', 'Freshworks', 'Zoho'],
      answer: {
        summary: 'Hard budgets, loop detection and clear stop conditions.',
        blocks: [
          { type: 'points', items: [
            'Hard limits on steps, tokens, tool calls, wall-clock time and spend per task',
            'Detect repeated identical tool calls or no progress; escalate to a fallback or a human',
            'Clear stop conditions in the prompt; require the agent to state what is still missing',
            'Log every step so loops are visible and budgets can trigger alerts',
          ] },
        ],
      },
    },
    {
      title: 'What is prompt injection, and how do you defend an LLM application against it?',
      level: 'HARD', pro: true, asked: 82, companies: ['Bosch', 'Capgemini', 'Salesforce', 'Accenture', 'Paytm', 'Infosys', 'Deloitte', 'Apple', 'Amazon', 'AMD', 'Microsoft', 'Wipro', 'Samsung'],
      answer: {
        summary: 'Untrusted text carries instructions that override the developer\'s intent. No wording fully prevents it, so layer controls.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Types', text: 'Direct (user message) and indirect (hidden in web pages, documents, retrieved content, tool results).' },
            { title: 'Defend', text: 'Treat external content as data, separate instructions from content, validate and sanitize inputs, screen with an injection classifier.' },
            { title: 'Limit blast radius', text: 'Least-privilege tools, no secrets in the prompt, human approval for sensitive actions, application-side permission checks.' },
            { title: 'Ongoing', text: 'Validate outputs, log decisions, red-team regularly.' },
          ] },
        ],
      },
    },
    {
      title: 'What is jailbreaking, and how do you mitigate it?',
      level: 'MEDIUM', asked: 59, companies: ['Amazon', 'Morgan Stanley', 'Red Hat', 'Accenture', 'LTIMindtree', 'Walmart', 'Myntra', 'PwC', 'HPE', 'Freshworks', 'Airtel', 'Apple', 'Oracle', 'NetApp'],
      answer: {
        summary: 'Crafting inputs (role-play, hypotheticals, encoding tricks, multi-turn escalation) to bypass safety rules.',
        blocks: [
          { type: 'points', items: [
            'Model-level alignment, input and output moderation, system-prompt hardening',
            'Rate limits and abuse detection; continuous red-teaming with a growing attack library',
            'Assume some attempts succeed; design downstream controls so a jailbreak cannot cause serious harm',
          ] },
        ],
      },
    },
    {
      title: 'Users are leaking your system prompt. How do you respond?',
      level: 'MEDIUM', asked: 53, companies: ['Mphasis', 'Airbnb', 'KPMG', 'Spotify', 'Ola', 'Razorpay', 'Snap', 'IBM', 'SAP', 'Palo Alto Networks', 'PayPal', 'Datadog', 'Tech Mahindra', 'Snowflake', 'Cognizant'],
      answer: {
        summary: 'Assume it can be extracted; keep secrets and critical logic out of it.',
        blocks: [
          { type: 'points', items: [
            'Never put secrets, credentials or must-stay-private business logic in the prompt',
            'Move sensitive logic and data access into server-side code and tools with proper authorization',
            'Output filters for verbatim prompt text and canary strings to detect leaks; "do not reveal" instructions are only a weak extra layer',
          ] },
        ],
      },
    },
    {
      title: 'What are guardrails, and how do you implement them?',
      level: 'MEDIUM', asked: 65, companies: ['Twilio', 'Red Hat', 'Swiggy', 'Razorpay', 'Myntra', 'Snowflake', 'Shopify', 'Salesforce', 'Qualcomm', 'Tesla', 'AMD', 'Dropbox', 'Bosch', 'LinkedIn', 'Deloitte'],
      answer: {
        summary: 'Checks around the model on inputs, outputs and tool actions.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Input filters', text: 'Toxicity, PII, injection attempts, off-topic requests.' },
            { title: 'Output filters', text: 'Unsafe content, policy violations, ungrounded claims, schema validity.' },
            { title: 'Action policies', text: 'A policy engine validating tool calls against the user\'s permissions.' },
          ] },
          { type: 'tip', text: 'Rules and regexes for simple cases, classifier or LLM moderation for nuance. Run cheap checks first, decide block, rewrite or escalate, and measure false positives.' },
        ],
      },
    },
    {
      title: 'How do you control cost and latency of an LLM application in production?',
      level: 'MEDIUM', asked: 74, companies: ['Razorpay', 'Morgan Stanley', 'Freshworks', 'Twilio', 'Shopify', 'Nvidia', 'SAP', 'Goldman Sachs', 'Arista', 'Airbnb', 'Fortinet', 'Cloudflare', 'MediaTek', 'Juniper', 'Infosys'],
      answer: {
        summary: 'Route, cache, trim and stream.',
        blocks: [
          { type: 'points', items: [
            'Route to the smallest capable model; escalate only when needed',
            'Prompt caching, exact-match and semantic caching',
            'Shorter prompts, fewer retrieved chunks, capped outputs; batch non-urgent work, parallelize independent calls',
            'Stream tokens, set timeouts with fallbacks, monitor cost per request and feature with budgets and alerts',
          ] },
        ],
      },
    },
    {
      title: 'What should you log and monitor for an LLM application (LLMOps)?',
      level: 'MEDIUM', asked: 55, companies: ['Netflix', 'PwC', 'Cognizant', 'Morgan Stanley', 'Freshworks', 'EY', 'Mphasis', 'LinkedIn', 'Cisco', 'SAP', 'Arista', 'GitLab', 'Persistent', 'Snowflake', 'Slack'],
      answer: {
        summary: 'Trace every request, track quality continuously and pin model versions.',
        blocks: [
          { type: 'points', items: [
            'Per request: prompt and model version, retrieved chunk IDs, tool calls and results, latency (including time to first token), tokens, cost, safety decisions, user feedback; hash or redact sensitive text',
            'Quality: sampled human review, LLM-judge scores, groundedness, refusal and error rates, topic drift',
            'Pin model versions; run your eval suite before adopting a new model or prompt',
          ] },
        ],
      },
    },
    {
      title: 'How do you test an AI agent before shipping it?',
      level: 'HARD', pro: true, asked: 61, companies: ['Freshworks', 'Deloitte', 'Airtel', 'Apple', 'Ericsson', 'NetApp', 'Tech Mahindra', 'Shopify', 'Mphasis', 'GitLab', 'MediaTek', 'Palo Alto Networks', 'Paytm', 'Fortinet', 'KPMG'],
      answer: {
        summary: 'Test tools alone, trajectories with mocked tools, prompt regressions and red-team cases, then roll out gradually.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Unit-test tools', text: 'Inputs, errors, permissions, without the model' },
            { title: 'Integration-test trajectories', text: 'Mocked tools: right tools, sensible order, within budget' },
            { title: 'Regression and red-team suites', text: 'LLM-as-judge plus assertions; injection and misuse cases' },
            { title: 'Gradual rollout', text: 'Shadow mode, canary, human approval for risky actions; watch task success, cost and escalations' },
          ] },
        ],
      },
    },
    {
      title: 'How do you address bias, privacy and compliance in generative AI applications?',
      level: 'MEDIUM', asked: 58, companies: ['F5', 'Palo Alto Networks', 'Juniper', 'Microsoft', 'IBM', 'Qualcomm', 'Tech Mahindra', 'PayPal', 'Capgemini', 'Spotify', 'Morgan Stanley', 'Cisco', 'Paytm', 'Infosys'],
      answer: {
        summary: 'Evaluate for bias, minimize personal data, and keep audit trails and transparency.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Bias', text: 'Evaluate outputs across demographic groups and languages; diverse data; review high-impact decisions.' },
            { title: 'Privacy', text: 'Minimize and redact personal data before sending to models; set retention and training-use terms with providers; access control on retrieved documents.' },
            { title: 'Compliance and transparency', text: 'Log decisions for audit, disclose AI use, offer human escalation, follow regional and industry rules.' },
          ] },
        ],
      },
    },
  ],
};