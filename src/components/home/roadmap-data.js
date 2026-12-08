// The two home-page roadmaps. To change a roadmap, edit it here: no other file needs to change.
// practice links point at real topics, so the slug must match a topic in src/data/topics.

const ai = (slug, label) => ({ label, href: `/problems?topic=${slug}` });

export const ROADMAPS = [
  {
    id: 'ai',
    name: 'AI Engineer',
    tagline: 'Build products on top of LLMs',
    tone: 'blue',
    summary:
      'You use powerful pre-trained models to build real products: chatbots, search, copilots and agents. Less model training, more retrieval, tools, evaluation and shipping.',
    facts: [
      ['Day to day', 'Prompts, RAG pipelines, agents, APIs'],
      ['Core tools', 'Python, FastAPI, LangChain, vector DBs'],
      ['Interviews ask', 'RAG, agents, evaluation, AI system design'],
    ],
    stages: [
      {
        title: 'Python and API basics',
        weeks: 2,
        why: 'Everything you build will be a Python service that talks to a model.',
        topics: ['Python for AI', 'async / await', 'REST and FastAPI', 'Pydantic and typing', 'Git and Docker basics'],
        outcome: 'Ship a small API that wraps a model call',
        practice: [ai('python-for-ai-ml', 'Python for AI'), ai('fastapi', 'FastAPI')],
      },
      {
        title: 'ML and maths refresher',
        weeks: 2,
        why: 'You do not need to train models, but you must explain how they are trained and judged.',
        topics: ['Probability basics', 'Supervised vs unsupervised', 'Train / validation / test', 'Precision, recall, F1', 'Overfitting'],
        outcome: 'Explain how a model learns and how you measure it',
        practice: [ai('statistics-math', 'Statistics and Math'), ai('ml-fundamentals', 'ML Fundamentals')],
      },
      {
        title: 'LLM foundations',
        weeks: 3,
        why: 'Know what is inside the model you call, so you can prompt it and debug it.',
        topics: ['Transformers and attention', 'Tokens and context window', 'Prompt engineering', 'Temperature and sampling', 'Function calling', 'Structured JSON output'],
        outcome: 'Pick the right model and prompt it for a task',
        practice: [ai('generative-ai-llms', 'Generative AI and LLMs')],
      },
      {
        title: 'Embeddings and search',
        weeks: 2,
        why: 'Search is how models get access to your data.',
        topics: ['Text embeddings', 'Cosine similarity', 'Chunking strategies', 'Hybrid search (BM25 + vectors)', 'Re-ranking'],
        outcome: 'Build semantic search that finds the right passage',
        practice: [ai('embeddings-retrieval', 'Embeddings and Retrieval')],
      },
      {
        title: 'RAG and vector databases',
        weeks: 3,
        why: 'The most asked topic in AI engineer interviews.',
        topics: ['RAG pipeline end to end', 'FAISS / pgvector / Pinecone', 'Metadata filtering', 'Query rewriting', 'RAG evaluation', 'Reducing hallucination'],
        outcome: 'Build and evaluate a RAG app over your own documents',
        practice: [ai('rag-vector-db', 'RAG and Vector DBs')],
      },
      {
        title: 'Agents and tool use',
        weeks: 3,
        why: 'Agents let a model plan, call tools and finish multi-step tasks.',
        topics: ['ReAct and planning', 'Tool calling', 'Memory', 'Multi-agent patterns', 'LangGraph / LlamaIndex', 'Handling failures'],
        outcome: 'Build an agent that uses tools reliably',
        practice: [ai('ai-agents', 'AI Agents')],
      },
      {
        title: 'Fine-tuning, when needed',
        weeks: 2,
        why: 'Know when prompting or RAG is enough, and when it is not.',
        topics: ['Prompting vs RAG vs fine-tuning', 'LoRA and QLoRA', 'Instruction datasets', 'PEFT', 'Evaluating tuned models'],
        outcome: 'Decide between prompting, RAG and fine-tuning, with reasons',
        practice: [ai('fine-tuning', 'Fine-tuning')],
      },
      {
        title: 'Production and AI system design',
        weeks: 3,
        why: 'This is what separates a demo from a product, and what senior rounds test.',
        topics: ['LLM evaluation', 'Guardrails and safety', 'Latency and cost', 'Caching and batching', 'Observability', 'End-to-end AI app design'],
        outcome: 'Design an AI product and defend every trade-off',
        practice: [ai('ai-system-design', 'AI System Design')],
      },
    ],
  },
  {
    id: 'ml',
    name: 'ML Engineer',
    tagline: 'Train, evaluate and ship models',
    tone: 'green',
    summary:
      'You build the models themselves: clean the data, choose and train algorithms, tune them, then deploy and monitor them in production. Stronger maths, deeper training knowledge, plus MLOps.',
    facts: [
      ['Day to day', 'Data, training runs, metrics, deployment'],
      ['Core tools', 'Python, pandas, PyTorch, MLflow, Docker'],
      ['Interviews ask', 'Maths, classical ML, deep learning, ML design'],
    ],
    stages: [
      {
        title: 'Python, data and SQL',
        weeks: 3,
        why: 'Most of the job is data. Be fast at cleaning and exploring it.',
        topics: ['NumPy and pandas', 'Data cleaning', 'EDA and visualisation', 'SQL joins and window functions', 'Feature engineering basics'],
        outcome: 'Turn a messy dataset into a clean training table',
        practice: [ai('python-for-ai-ml', 'Python for AI')],
      },
      {
        title: 'Maths and statistics',
        weeks: 4,
        why: 'The foundation every ML interview comes back to.',
        topics: ['Linear algebra', 'Probability and distributions', 'Hypothesis testing', 'Bayes theorem', 'Gradient descent', 'Bias vs variance'],
        outcome: 'Derive and explain why an algorithm works',
        practice: [ai('statistics-math', 'Statistics and Math')],
      },
      {
        title: 'Classical machine learning',
        weeks: 4,
        why: 'On tabular data, these models still win. Interviews test them hard.',
        topics: ['Linear and logistic regression', 'Decision trees and random forests', 'Gradient boosting (XGBoost)', 'SVM and k-NN', 'Clustering and PCA', 'Cross-validation and metrics'],
        outcome: 'Pick, train and tune the right model for a dataset',
        practice: [ai('ml-fundamentals', 'ML Fundamentals')],
      },
      {
        title: 'Deep learning',
        weeks: 4,
        why: 'Images, text and audio all run on neural networks.',
        topics: ['Neural networks and backprop', 'CNNs', 'RNNs and LSTMs', 'Optimisers and regularisation', 'Batch norm and dropout', 'PyTorch'],
        outcome: 'Train a neural network and fix it when it will not learn',
        practice: [ai('deep-learning', 'Deep Learning')],
      },
      {
        title: 'Transformers and NLP',
        weeks: 3,
        why: 'Modern models are transformers. Understand the architecture, not just the API.',
        topics: ['Attention and transformers', 'BERT vs GPT', 'Embeddings', 'Transfer learning', 'Tokenisation', 'BLEU and perplexity'],
        outcome: 'Explain a transformer block and adapt a pre-trained model',
        practice: [ai('generative-ai-llms', 'Generative AI and LLMs'), ai('embeddings-retrieval', 'Embeddings')],
      },
      {
        title: 'Training at scale',
        weeks: 3,
        why: 'Real models are big, slow and expensive. Learn to train them well.',
        topics: ['Fine-tuning and LoRA', 'Mixed precision', 'Distributed training', 'Hyperparameter tuning', 'Imbalanced data', 'Experiment tracking'],
        outcome: 'Run reproducible, efficient training experiments',
        practice: [ai('fine-tuning', 'Fine-tuning')],
      },
      {
        title: 'MLOps and model serving',
        weeks: 3,
        why: 'A model nobody can call is worth nothing. Deploy and watch it.',
        topics: ['Serving with FastAPI', 'Docker and CI/CD', 'MLflow and versioning', 'Monitoring and data drift', 'Feature stores', 'Batch vs real-time inference'],
        outcome: 'Deploy a model and notice when it starts to degrade',
        practice: [ai('fastapi', 'FastAPI')],
      },
      {
        title: 'ML system design',
        weeks: 2,
        why: 'Senior rounds ask you to design the whole system, not just the model.',
        topics: ['Recommendation systems', 'Ranking and search', 'Fraud detection', 'A/B testing', 'Offline vs online metrics', 'Trade-offs at scale'],
        outcome: 'Design an ML system from data to monitoring',
        practice: [ai('ai-system-design', 'System Design')],
      },
    ],
  },
];

// Shown at the end of both roadmaps
export const FINISH = {
  title: 'Interview-ready',
  text: 'Round it off with core CS and HR, then read what real rounds look like.',
  links: [
    { label: 'Core CS (OS, DBMS, Networks)', href: '/problems/core' },
    { label: 'HR round', href: '/problems/hr' },
    { label: 'Interview experiences', href: '/interview-experiences' },
  ],
};