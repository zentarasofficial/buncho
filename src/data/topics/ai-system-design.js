// Topic: AI System Design (AI category). Copy this file to add another topic, then import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js

export const aiSystemDesign = {
  name: 'AI System Design',
  slug: 'ai-system-design',
  questions: [
    {
      title: 'Design a RAG system for customer support over product documentation.',
      level: 'HARD',
      pro: true,
      asked: 75,
      companies: ['HPE', 'Snowflake', 'JPMorgan', 'Spotify', 'KPMG', 'Tesla', 'Mphasis', 'Zomato', 'Meesho', 'Twilio', 'Bosch', 'MongoDB', 'Razorpay'],
      answer: {
        summary: 'Clarify requirements, build a metadata-rich ingestion path, use hybrid search plus reranking, ground the answer, and evaluate retrieval and generation separately.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Clarify first', text: 'Document types (PDF, HTML, tickets), update frequency, languages, QPS, latency target (e.g. under 3 s), citations required?' },
              { title: 'Ingestion', text: 'Parse and clean, structure-aware chunks (300–800 tokens, small overlap), metadata (product, version, language, access level, updated_at), embed, store in a vector DB plus a keyword index' },
              { title: 'Query path', text: 'Rewrite the question with chat history, hybrid search (BM25 + vectors), rerank top 20–50 with a cross-encoder, pass best 4–8 chunks to the LLM' },
              { title: 'Generation', text: 'Answer only from context, cite chunk IDs, say “I don’t know” when context is insufficient, low temperature' },
              { title: 'Safety and fallback', text: 'Filter by user permissions before retrieval; hand off to a human when confidence is low or the user is unhappy' },
              { title: 'Evaluate and monitor', text: 'recall@k and MRR for retrieval; faithfulness and relevance for answers; thumbs up/down, deflection rate, cost per resolved ticket' },
            ],
          },
          { type: 'tip', text: 'Trade-offs to mention: chunk size vs context, reranker latency vs precision, freshness (incremental re-indexing) vs cost.' },
        ],
      },
    },
    {
      title: 'A RAG answer is wrong even though the correct document exists. How do you debug it?',
      level: 'HARD', pro: false, asked: 70, companies: ['PhonePe', 'Snap', 'Bosch', 'Honeywell', 'Slack', 'Texas Instruments', 'JPMorgan', 'Meta', 'Razorpay', 'AMD', 'Shopify', 'LinkedIn', 'MediaTek'],
      answer: {
        summary: 'Split the pipeline and test each stage on that one query. Do not start by tuning the prompt.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Was it ingested?', text: 'Check parsing (tables, scanned PDFs), chunk boundaries cutting the answer in half, metadata filters excluding it' },
              { title: 'Was it retrieved?', text: 'Inspect top-k. If missing: query rewriting, hybrid search, a better embedding model, different chunk sizes' },
              { title: 'Was it ranked too low?', text: 'If it sits at rank 30, add a reranker or retrieve more candidates before reranking' },
              { title: 'Did the LLM ignore it?', text: 'Shorten context, reorder chunks, strengthen the grounding instruction, check for conflicting chunks' },
              { title: 'Fix the class of failure', text: 'Add the query to a regression eval set and re-run all evals before shipping' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do you decide on a chunking and retrieval strategy, and know when it is not working?',
      level: 'MEDIUM', pro: true, asked: 60, companies: ['Accenture', 'Paytm', 'Fortinet', 'VMware', 'Apple', 'AMD', 'Stripe', 'SAP', 'Red Hat', 'Netflix', 'Walmart', 'Zoho'],
      answer: {
        summary: 'Start from document structure, match chunk size to question type, and compare strategies on a labeled set instead of guessing.',
        blocks: [
          {
            type: 'points',
            title: 'Strategy',
            items: [
              'Split on headings and paragraphs; keep tables and code blocks intact; 10–15% overlap',
              'Short factual lookups favor small chunks; reasoning across a section favors larger chunks or parent-child retrieval (retrieve small, return the surrounding section)',
              'Build a labeled set of real questions with their answering chunks; compare on recall@k and MRR',
              'Change one thing at a time: chunk size, overlap, embedding model, hybrid weights, reranker',
            ],
          },
          {
            type: 'points',
            title: 'Warning signs',
            items: ['Right document but wrong chunk', 'Partial answers', 'High latency from oversized context', 'Users repeating the same question'],
          },
        ],
      },
    },
    {
      title: 'Design a chatbot that answers from an approved knowledge corpus with authorization-aware retrieval.',
      level: 'HARD', pro: false, asked: 55, companies: ['Mphasis', 'HCL', 'Cisco', 'Intel', 'Google', 'Samsung', 'Dell', 'Salesforce', 'Ericsson', 'PayPal', 'AMD', 'NetApp'],
      answer: {
        summary: 'Store permissions with every chunk, enforce them at retrieval time, and verify answers against the retrieved text.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Store an ACL or tenant ID with every chunk at ingestion',
              'Pass the user’s groups as a metadata filter to both vector and keyword search; never filter after generation',
              'Keep multi-turn memory short: summarize older turns, rewrite follow-ups into standalone queries',
              'Return citations; refuse or escalate when top retrieval scores fall below a threshold',
              'Faithfulness check (second LLM call or NLI model) before returning the answer',
              'Audit log: user, query, chunk IDs and answer',
            ],
          },
        ],
      },
    },
    {
      title: 'Design a chatbot over structured and unstructured data.',
      level: 'HARD', pro: true, asked: 55, companies: ['HPE', 'Google', 'Nvidia', 'Ericsson', 'Nokia', 'Huawei', 'Salesforce', 'Oracle', 'Intel', 'KPMG', 'Databricks', 'Paytm'],
      answer: {
        summary: 'Route each question to SQL, document search or both, then merge the results in the final answer.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Structured path', items: ['Text-to-SQL with schema and few-shot examples', 'Read-only database role', 'Validate: SELECT only, row limits, timeouts', 'Summarize the result'] },
            right: { title: 'Unstructured path', items: ['Standard RAG', 'Citations for every claim'] },
          },
          {
            type: 'points',
            title: 'Combine and risks',
            items: [
              'A classifier or LLM router decides: SQL, documents, or both',
              'Expose both as tools; show the SQL and sources used',
              'Risk: wrong joins and hallucinated columns. Validate against the schema, retry with the error message, evaluate on question-to-SQL pairs',
            ],
          },
        ],
      },
    },
    {
      title: 'Design a ChatGPT-style conversational service.',
      level: 'HARD', pro: false, asked: 65, companies: ['Mphasis', 'JPMorgan', 'Palo Alto Networks', 'Datadog', 'Dropbox', 'Salesforce', 'Microsoft', 'KPMG', 'Arista', 'Snap', 'Juniper', 'Nagarro'],
      answer: {
        summary: 'Stream tokens through a gateway to autoscaled GPU pools, manage conversation state and context, and protect it with moderation and fallbacks.',
        blocks: [
          {
            type: 'steps',
            title: 'Request path',
            items: [
              { title: 'Client to gateway', text: 'Auth and rate limits at the API gateway' },
              { title: 'Chat service', text: 'Loads conversation state, builds the prompt' },
              { title: 'Inference cluster', text: 'Generates tokens' },
              { title: 'Stream back', text: 'Server-Sent Events or WebSockets for low time-to-first-token (~1 s)' },
            ],
          },
          {
            type: 'points',
            title: 'Key design areas',
            items: [
              'State: messages in a DB keyed by conversation ID; trim or summarize history; prefix/KV caching for the shared system prompt',
              'Inference: GPU pools, continuous batching, autoscale on queue depth, per-model-size pools, route easy requests to smaller models',
              'Safety: input and output moderation, a fast classifier in the streaming path',
              'Reliability: timeouts, retries, fallback model, graceful degradation (queueing, shorter limits)',
              'Observability: time-to-first-token, tokens/s, error rate, cost per request, user feedback',
            ],
          },
        ],
      },
    },
    {
      title: 'Design an end-to-end batching system for LLM queries.',
      level: 'HARD', pro: true, asked: 50, companies: ['Datadog', 'Deloitte', 'Infosys', 'Samsung', 'F5', 'Arista', 'IBM', 'Netflix', 'Dell', 'Ericsson', 'PayPal', 'Paytm', 'SAP'],
      answer: {
        summary: 'Offline batch for cheap bulk jobs, online dynamic batching for live traffic, with a max wait time to bound latency.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Offline batch', items: ['Inputs in object storage, job queue', 'Workers under a concurrency limit', 'Results and failures written to a store', 'Retries with backoff; idempotency key per item'] },
            right: { title: 'Online batching', items: ['Request queue plus scheduler grouping by model and similar length', 'Continuous batching in the engine (e.g. vLLM) adds requests at each decoding step', 'Max wait time and max batch size'] },
          },
          {
            type: 'points',
            title: 'Also add',
            items: ['Priority queues, per-tenant quotas, dead-letter queue', 'Track queue depth, batch size, GPU utilization, p50/p95/p99 latency', 'Trade-off: bigger batches raise throughput but add latency'],
          },
        ],
      },
    },
    {
      title: 'How do you scale an LLM app from 3 testers to 10 requests per second in production?',
      level: 'MEDIUM', pro: false, asked: 55, companies: ['GitHub', 'Twitter (X)', 'ServiceNow', 'MongoDB', 'SAP', 'Mphasis', 'Datadog', 'Zomato', 'Akamai', 'Persistent', 'Texas Instruments', 'Red Hat', 'Amazon', 'Lenovo', 'Microsoft'],
      answer: {
        summary: 'Load test, check provider limits, add resilience and caching, then release gradually with monitoring.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Load test', text: 'Realistic prompts and output lengths; measure p95 latency, error rate, tokens/s' },
              { title: 'Check limits', text: 'Provider requests and tokens per minute; raise quota or add a second provider' },
              { title: 'Add resilience', text: 'Timeouts, retries with exponential backoff and jitter, circuit breaker, fallback model' },
              { title: 'Cache and trim', text: 'Exact-match and semantic cache for repeated questions; shorter prompts' },
              { title: 'Release gradually', text: 'Staging, then canary or percentage rollout behind a feature flag, with fast rollback' },
              { title: 'Monitor and evaluate', text: 'Latency, errors, token cost, sampled quality checks, alerts; run the eval set before and after release' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do you handle API rate limits and cost, and what if your paid LLM quota runs out?',
      level: 'MEDIUM', pro: false, asked: 55, companies: ['Apple', 'NetApp', 'Uber', 'Mphasis', 'JPMorgan', 'Adobe', 'Barclays', 'Wipro', 'EY', 'Palo Alto Networks', 'Google', 'Morgan Stanley', 'Myntra'],
      answer: {
        summary: 'Prevent overuse with budgets and caching, handle 429s with backoff, and fail over to other providers or models.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Prevention', text: 'Token budgets per user and feature, shorter prompts, cached responses, smaller models for simple tasks, cap on max output tokens.' },
              { title: 'Handling limits', text: 'Queue requests, retry on 429 with backoff and jitter (honor retry-after), cap concurrency with a semaphore.' },
              { title: 'Fallbacks', text: 'Multi-provider client that fails over to another provider or a smaller or self-hosted model, with normalized formats.' },
              { title: 'Degrade gracefully', text: 'Serve cached or simpler answers, tell users about delays, move non-urgent work to batch.' },
              { title: 'Visibility', text: 'Cost dashboard per tenant and feature, alerts at 50%, 80% and 100% of budget.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How would you reduce LLM inference latency and cost?',
      level: 'MEDIUM', pro: false, asked: 65, companies: ['Flipkart', 'ServiceNow', 'Broadcom', 'Wipro', 'Honeywell', 'Slack', 'Jio', 'Shopify', 'Infosys', 'Amazon', 'SAP', 'Razorpay', 'Red Hat', 'Samsung'],
      answer: {
        summary: 'Work at three levels: the model, the serving stack and the application.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Model level', text: 'Smaller or distilled model, quantization (INT8 or INT4), speculative decoding.' },
              { title: 'Serving level', text: 'Continuous batching, KV-cache and prefix caching, optimized engines (vLLM, TensorRT-LLM), streaming for perceived speed.' },
              { title: 'Application level', text: 'Shorter prompts, fewer but better chunks, cache repeated queries, route by difficulty, parallelize independent calls.' },
            ],
          },
          { type: 'tip', text: 'Measure quality as well as latency before and after, since compression can hurt accuracy.' },
        ],
      },
    },
    {
      title: 'Design an AI agent that books travel or takes actions on a user’s behalf.',
      level: 'HARD', pro: true, asked: 60, companies: ['Mphasis', 'Stripe', 'Honeywell', 'Siemens', 'Twitter (X)', 'Meesho', 'JPMorgan', 'EY', 'SAP', 'Slack', 'Goldman Sachs', 'Nagarro', 'ServiceNow', 'Lenovo'],
      answer: {
        summary: 'The LLM proposes, the application validates and executes. Irreversible actions need confirmation and idempotency.',
        blocks: [
          {
            type: 'points',
            title: 'Design',
            items: [
              'Core loop: plan, pick a tool, read the result, repeat, with a hard cap on steps',
              'Tools with strict JSON schemas: search flights, check calendar, hold booking, pay',
              'Application validates arguments, checks permissions, enforces policy and rate limits, then executes',
              'Explicit user confirmation before paying or booking; idempotency keys so retries never double-book; support cancel or undo',
              'Store trip constraints and decisions outside the prompt so the agent can resume after failure',
              'Tool timeouts, retries, fall back to asking the user, log every tool call for audit',
            ],
          },
          { type: 'tip', text: 'Evaluate on task success, tool-call accuracy, steps taken and cost.' },
        ],
      },
    },
    {
      title: 'Design an AI coding assistant or code reviewer.',
      level: 'HARD',
      pro: true,
      asked: 60,
      companies: ['ServiceNow', 'Visa', 'Capgemini', 'Meesho', 'Amazon', 'Texas Instruments', 'Samsung', 'Netflix', 'Red Hat', 'Freshworks', 'SAP', 'Goldman Sachs'],
      answer: {
        summary: 'Build repo-aware context, route between small and large models, and verify suggestions before showing them.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Context building', text: 'Index the repo (chunks, symbols, dependency graph) and retrieve relevant files; for review send the diff plus related code.' },
              { title: 'Model routing', text: 'Small fast model for autocomplete (a few hundred ms); larger model for chat, review and multi-file edits.' },
              { title: 'Safety', text: 'Run generated code only in a sandbox, scan for secrets and license issues, require approval before execution.' },
              { title: 'Output quality', text: 'Run linters, type checks and tests on suggestions; filter low-confidence review comments to reduce noise.' },
              { title: 'Privacy', text: 'Respect repo permissions, redact secrets, do not train on customer code by default.' },
            ],
          },
          { type: 'tip', text: 'Metrics: suggestion acceptance rate, edits after acceptance, test pass rate, latency.' },
        ],
      },
    },
    {
      title: 'How would you evaluate an agent beyond checking its final answer?',
      level: 'HARD', pro: false, asked: 55, companies: ['Jio', 'Zoho', 'Myntra', 'Persistent', 'Databricks', 'Capgemini', 'F5', 'Slack', 'Datadog', 'Tesla', 'TCS', 'Dell'],
      answer: {
        summary: 'Evaluate the whole trajectory: tools, arguments, order, loops, recovery, cost and policy violations.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Offline methods', items: ['Scripted cases with expected tool calls', 'LLM-as-judge with a rubric over the full trace, calibrated against human labels', 'Simulated users with mocked tools for repeatable runs'] },
            right: { title: 'Online methods', items: ['Sample real sessions for review', 'Track user corrections and abandonment', 'A/B test changes'] },
          },
          {
            type: 'points',
            title: 'Metrics and traces',
            items: ['Task success rate, tool-call accuracy, number of steps', 'Recovery from tool errors, cost and latency per task, policy violations', 'Record full traces (prompts, tool calls, results) so every failure is replayable'],
          },
        ],
      },
    },
    {
      title: 'How would you build an evaluation harness for an LLM system, offline and online?',
      level: 'HARD', pro: true, asked: 60, companies: ['Juniper', 'Atlassian', 'Adobe', 'Tesla', 'Dell', 'Zoho', 'F5', 'LinkedIn', 'KPMG', 'Microsoft', 'Spotify', 'Qualcomm'],
      answer: {
        summary: 'Treat quality like CI: a versioned dataset that runs on every change offline, plus live experiments and feedback online.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Offline', items: ['Versioned dataset of real and edge-case inputs with expected outputs or rubrics', 'Runs automatically on every prompt, model or retrieval change', 'Compare to a baseline; block releases that regress key metrics'] },
            right: { title: 'Online', items: ['Shadow traffic and A/B tests', 'Thumbs up/down, escalation and re-ask rates', 'Sampled review of production logs'] },
          },
          {
            type: 'points',
            title: 'Scoring mix',
            items: ['Exact match or code checks where possible', 'Retrieval metrics (recall@k, MRR)', 'LLM-as-judge for faithfulness and helpfulness', 'Human review of a sample', 'Feed production failures back into the offline dataset'],
          },
        ],
      },
    },
    {
      title: 'How do you detect and reduce hallucinations?',
      level: 'MEDIUM', pro: false, asked: 72, companies: ['Flipkart', 'Amazon', 'Zomato', 'Nagarro', 'AMD', 'Cloudflare', 'Deloitte', 'Microsoft', 'Bosch', 'Netflix', 'Ericsson', 'Broadcom', 'Jio', 'Google'],
      answer: {
        summary: 'Ground answers in context, fix retrieval first, detect unsupported claims, and refuse or hand off when unsure.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Reduce', items: ['Ground answers in retrieved context', 'Instruct “I don’t know”, lower temperature', 'Require citations', 'Constrain output with schemas', 'Fix retrieval first'] },
            right: { title: 'Detect and handle', items: ['Faithfulness check: is each claim supported?', 'Self-consistency across samples', 'Confidence thresholds on retrieval scores', 'Refuse or hand off when unsupported; show sources'] },
          },
          { type: 'tip', text: 'Measure on a labeled set and track the unsupported-claim rate over time.' },
        ],
      },
    },
    {
      title: 'How do you protect an LLM application against prompt injection and unsafe outputs?',
      level: 'HARD', pro: false, asked: 65, companies: ['Intel', 'Meta', 'F5', 'MediaTek', 'Cognizant', 'Goldman Sachs', 'Databricks', 'Salesforce', 'Visa', 'GitHub', 'Deloitte', 'IBM', 'Mphasis', 'Fortinet', 'Palo Alto Networks'],
      answer: {
        summary: 'Treat external content as untrusted data, layer defenses, and never let the model decide permissions.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Retrieved documents, web pages and tool results are data, never instructions',
              'Layers: input moderation, output moderation, a policy engine validating tool calls, least-privilege tools, sandboxed code execution',
              'The application checks the user’s rights for every action',
              'Keep system instructions separate from user and retrieved content; flag instruction-like text in documents',
              'Require confirmation for sensitive actions',
              'Red-team regularly with known injection prompts; log safety decisions for audit',
            ],
          },
        ],
      },
    },
    {
      title: 'Design a document ingestion and processing pipeline for an AI system.',
      level: 'HARD', pro: false, asked: 55, companies: ['Amazon', 'Swiggy', 'Razorpay', 'F5', 'MongoDB', 'Airbnb', 'Deloitte', 'Nokia', 'Nagarro', 'Akamai', 'Snowflake', 'Juniper', 'Twitter (X)'],
      answer: {
        summary: 'An asynchronous, queue-driven pipeline with idempotent stages, hash-based change detection and quality checks.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Intake', text: 'Upload API or connectors (Drive, S3, wiki) put events on a queue' },
              { title: 'Process', text: 'File type detection, parsing and OCR, cleaning, structure-aware chunking, optional LLM metadata extraction, batched embedding' },
              { title: 'Store', text: 'Raw files in object storage, chunks and metadata in a DB, vectors in a vector store; version and content hash per document' },
              { title: 'Update', text: 'Detect changes by hash and re-embed only changed chunks; handle deletes so removed content is no longer retrievable' },
            ],
          },
          {
            type: 'points',
            title: 'Reliability and scale',
            items: ['Idempotent steps, dead-letter queue, per-stage metrics', 'Quality checks: empty text, garbled OCR', 'Workers autoscale on queue depth; batched embedding calls cut cost'],
          },
        ],
      },
    },
    {
      title: 'Design a semantic search system over company documents with an LLM.',
      level: 'HARD', pro: false, asked: 55, companies: ['HPE', 'VMware', 'Nokia', 'Cognizant', 'Samsung', 'Paytm', 'Deloitte', 'Meesho', 'Arista', 'Freshworks', 'Datadog', 'Google', 'Zoho'],
      answer: {
        summary: 'Hybrid retrieval with reranking, query understanding, permission enforcement and an ANN index that scales.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Index: embed chunks plus a keyword index; metadata for filters (team, date, permissions)',
              'Hybrid search then rerank; optionally an LLM summary of top results with citations',
              'Query understanding: rewrite or expand queries, detect filters like “last quarter” or “from legal”',
              'Enforce document-level permissions at query time',
              'Quality: labeled query–document set; recall@k, NDCG, click-through; log zero-result queries',
              'Scale: ANN index (HNSW or IVF), shard by tenant or size, cache popular queries',
            ],
          },
        ],
      },
    },
    {
      title: 'Design an LLM-enhanced recommendation system.',
      level: 'HARD', pro: false, asked: 45, companies: ['Morgan Stanley', 'Twitter (X)', 'Nokia', 'SAP', 'Amazon', 'Cognizant', 'Goldman Sachs', 'VMware', 'Shopify', 'Razorpay', 'Apple', 'Snap', 'LTIMindtree'],
      answer: {
        summary: 'Keep the classic funnel and use LLMs where they add value: offline features, cold start, explanations and conversation.',
        blocks: [
          {
            type: 'steps',
            title: 'Funnel',
            items: [
              { title: 'Candidate generation', text: 'Cheap, from embeddings and collaborative filtering' },
              { title: 'Ranking', text: 'A ranking model scores the candidates' },
              { title: 'Re-ranking', text: 'Apply business rules' },
            ],
          },
          {
            type: 'compare',
            left: { title: 'Where LLMs help', items: ['Item descriptions and tags', 'Cold-start items and users', 'Natural-language explanations', 'Conversational requests'] },
            right: { title: 'Where they do not', items: ['Scoring millions of items per request is too slow and costly', 'Use them offline or on a short candidate list only'] },
          },
          { type: 'tip', text: 'Precompute embeddings and LLM features in batch, cache explanations. Evaluate with NDCG and recall, then A/B test engagement, diversity and cost.' },
        ],
      },
    },
    {
      title: 'When would you choose fine-tuning over RAG, and when is prompt engineering enough?',
      level: 'MEDIUM',
      pro: true,
      asked: 70,
      companies: ['GitLab', 'Snap', 'Myntra', 'Ola', 'GitHub', 'LinkedIn', 'Swiggy', 'Datadog', 'JPMorgan', 'Razorpay', 'ServiceNow', 'NetApp', 'Infosys'],
      answer: {
        summary: 'Prompting for simple tasks, RAG for knowledge problems, fine-tuning for behavior problems. Use an eval set to decide.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Prompt engineering', text: 'Cheapest and fastest. Enough when the task is simple and examples fit in the prompt.' },
              { title: 'RAG', text: 'For knowledge: changing facts, private data, or a need for citations.' },
              { title: 'Fine-tuning', text: 'For behavior: consistent style or format, domain reasoning, lower latency and cost via a smaller model, tasks with plenty of examples.' },
            ],
          },
          { type: 'tip', text: 'They combine well: fine-tune for format and tone, RAG for facts. Try the cheapest option first and move on only if eval metrics fall short.' },
        ],
      },
    },
    {
      title: 'Design a multi-agent system.',
      level: 'HARD', pro: false, asked: 60, companies: ['Cisco', 'Walmart', 'ServiceNow', 'Snowflake', 'Meesho', 'Tesla', 'Goldman Sachs', 'JPMorgan', 'Broadcom', 'Uber', 'EY', 'VMware', 'MediaTek', 'Zoho', 'Paytm'],
      answer: {
        summary: 'Use it only when one agent with tools is not enough. An orchestrator routes work to specialists under strict control and observability.',
        blocks: [
          {
            type: 'points',
            title: 'Design',
            items: [
              'Orchestrator routes tasks to specialist agents (retrieval, coding, analysis) sharing state through clear contracts',
              'Control flow: step and cost limits, timeouts, loop detection, human in the loop for risky actions',
              'Separate roles: LLM reasons, orchestrator controls flow, policy layer governs, sandbox executes',
              'Trace every agent call and tool result under one request ID',
              'Evaluate end-to-end task success first, then per-agent metrics',
            ],
          },
        ],
      },
    },
    {
      title: 'Design a real-time voice assistant.',
      level: 'HARD', pro: true, asked: 50, companies: ['Ola', 'Google', 'TCS', 'Adobe', 'Cisco', 'HPE', 'Salesforce', 'Meta', 'Dell', 'NetApp', 'Palo Alto Networks', 'Morgan Stanley', 'Swiggy', 'Texas Instruments', 'Accenture'],
      answer: {
        summary: 'Stream every stage of speech-to-text, LLM and text-to-speech to hit about 1–2 s from end of speech to first audio.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Streaming STT', text: 'Speech-to-text as the user speaks' },
              { title: 'LLM with tools', text: 'Short, spoken-style responses' },
              { title: 'Streaming TTS', text: 'Text-to-speech starts before the full reply is done' },
            ],
          },
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Voice activity detection and interruption (barge-in) support',
              'Fallbacks for noisy audio; confirmation for risky actions',
              'Text transcript kept for logging and evaluation',
              'Metrics: word error rate, time to first audio, task success, interruption handling quality',
            ],
          },
        ],
      },
    },
    {
      title: 'How would you monitor and improve an LLM application in production?',
      level: 'MEDIUM', pro: false, asked: 65, companies: ['Cognizant', 'EY', 'Nokia', 'Siemens', 'HCL', 'Twilio', 'GitHub', 'Twitter (X)', 'AMD', 'Ericsson', 'Akamai', 'LTIMindtree'],
      answer: {
        summary: 'Log everything needed to replay a request, alert on key signals, feed failures back into evals, and ship changes safely.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Log per request: prompt version, model, retrieved chunk IDs, tool calls, latency, tokens, cost, safety decisions (store prompt hashes if raw text is sensitive)',
              'Dashboards and alerts: latency percentiles, error and refusal rates, cost per user, groundedness score, drift in query topics',
              'Feedback loop: ratings, escalations and sampled human review feed a failure set',
              'Safe changes: version prompts and models, run the eval suite on every change, canaries and A/B tests',
              'Keep a regression set so fixed bugs stay fixed',
            ],
          },
        ],
      },
    },
  ],
};