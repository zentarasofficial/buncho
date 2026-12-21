// Topic: Fine-Tuning LLMs (AI category). Copy this file to add another topic, then import it in ../question-data.js
export const fineTuning = {
  name: 'Fine-Tuning LLMs',
  slug: 'fine-tuning',
  questions: [
    {
      title: 'How do you decide between prompt engineering, RAG and fine-tuning?',
      level: 'MEDIUM', asked: 78, companies: ['Ola', 'Morgan Stanley', 'Freshworks', 'Mphasis', 'Netflix', 'Huawei', 'Cognizant', 'Honeywell', 'Salesforce', 'GitLab', 'Broadcom', 'Oracle', 'Paytm'],
      answer: {
        summary: 'Prompting and retrieval change what the model sees; fine-tuning changes how it responds.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Prompting', text: 'Start here: cheapest and fastest.' },
            { title: 'RAG', text: 'When the gap is knowledge: private, large or fast-changing facts, citations, access control.' },
            { title: 'Fine-tuning', text: 'When the gap is behaviour: format, tone, domain reasoning, tool-use patterns, smaller cheaper model, or brittle long prompts.' },
          ] },
          { type: 'tip', text: 'Do not fine-tune to inject facts that change often, or without a reliable eval set and clean data. Common production answer is hybrid.' },
        ],
      },
    },
    {
      title: 'What is the difference between continued pretraining, supervised fine-tuning, instruction tuning and preference tuning?',
      level: 'MEDIUM', asked: 60, companies: ['Cognizant', 'Microsoft', 'Datadog', 'LinkedIn', 'Walmart', 'Huawei', 'Netflix', 'GitHub', 'Tesla', 'Goldman Sachs', 'Twilio', 'Red Hat'],
      answer: {
        summary: 'Four stages that add knowledge, task behaviour, general instruction following and preferences.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Continued pretraining', text: 'Next-token training on raw domain text; needs lots of data and usually hurts instruction following, so SFT follows.' },
            { title: 'SFT', text: 'Prompt and response pairs where the response is the exact target.' },
            { title: 'Instruction tuning', text: 'SFT on a broad, diverse instruction set.' },
            { title: 'Preference tuning', text: 'RLHF, DPO and relatives: optimize toward preferred responses.' },
          ] },
        ],
      },
    },
    {
      title: 'Should you start from a base model or an instruction-tuned (chat) model?',
      level: 'EASY', asked: 45, companies: ['Airtel', 'Flipkart', 'Broadcom', 'Nvidia', 'Amazon', 'SAP', 'Red Hat', 'Datadog', 'Capgemini', 'Dell', 'Twilio', 'Stripe', 'Cloudflare', 'Infosys'],
      answer: {
        summary: 'For most application tasks, start from the instruction-tuned variant.',
        blocks: [
          { type: 'compare',
            left: { title: 'Instruction-tuned', items: ['Already follows instructions and chat format', 'Carries safety tuning', 'A small SFT set only teaches your task'] },
            right: { title: 'Base model', items: ['Full control over output distribution or chat format', 'Heavy domain adaptation or research', 'You run your own post-training pipeline'] } },
          { type: 'tip', text: 'Always use the chat template the model was trained with.' },
        ],
      },
    },
    {
      title: 'Walk me through how you fine-tune an LLM end to end.',
      level: 'MEDIUM', asked: 82, companies: ['Zoom', 'ServiceNow', 'Microsoft', 'Morgan Stanley', 'Datadog', 'GitLab', 'Infosys', 'Deloitte', 'Fortinet', 'Akamai', 'Freshworks', 'Persistent', 'Databricks', 'NetApp'],
      answer: {
        summary: 'Baseline first, then data, training, evaluation and a careful rollout.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Define and baseline', text: 'Task, success metrics, prompting baseline' },
            { title: 'Data', text: 'Collect and clean; train, validation and test splits; check leakage and duplicates' },
            { title: 'Set up training', text: 'Base model, method (full, LoRA, QLoRA), chat template, loss masking, hyperparameters' },
            { title: 'Train and evaluate', text: 'Watch train and validation loss, save checkpoints, test on held-out set plus a regression suite' },
            { title: 'Deploy and iterate', text: 'Feature flag or canary, monitor quality, add failure cases to the data' },
          ] },
        ],
      },
    },
    {
      title: 'How do you prepare a high-quality fine-tuning dataset?',
      level: 'MEDIUM', asked: 66, companies: ['AMD', 'Mphasis', 'PhonePe', 'Salesforce', 'Freshworks', 'Ola', 'Meesho', 'Barclays', 'Zoho', 'Infosys', 'Spotify', 'Akamai'],
      answer: {
        summary: 'Realistic prompts, correct consistent responses, clean data, edge-case coverage and versioning.',
        blocks: [
          { type: 'points', items: [
            'Prompts that match production inputs; experts write targets for specialized tasks',
            'Remove duplicates and near-duplicates, broken or truncated examples, wrong labels, boilerplate',
            'Cover edge cases, refusals, diverse phrasings; balance the task mix',
            'Version the dataset with provenance so any model traces back to its data',
          ] },
        ],
      },
    },
    {
      title: 'What is a chat template, and what goes wrong if you get it wrong?',
      level: 'EASY', asked: 48, companies: ['Nokia', 'Oracle', 'Accenture', 'GitHub', 'Meesho', 'Texas Instruments', 'Goldman Sachs', 'Twitter (X)', 'Bosch', 'Deloitte', 'Razorpay', 'Walmart', 'Tech Mahindra'],
      answer: {
        summary: 'It formats messages into the exact token sequence (role and end-of-turn tokens) the model was trained on.',
        blocks: [
          { type: 'points', items: [
            'A different template shifts the input distribution',
            'Symptoms: lower quality, never stopping, echoing role tokens',
            'Use the tokenizer built-in template for both training and inference',
            'Decode a few formatted examples back to text to check',
          ] },
        ],
      },
    },
    {
      title: 'What is loss masking, and why train only on the response tokens?',
      level: 'MEDIUM', asked: 52, companies: ['Juniper', 'Qualcomm', 'Palo Alto Networks', 'MongoDB', 'Broadcom', 'Ola', 'Nokia', 'Visa', 'VMware', 'Salesforce', 'EY', 'Zoom', 'Meesho', 'Oracle'],
      answer: {
        summary: 'Prompt token labels are set to an ignore value so loss is computed only on the assistant response.',
        blocks: [
          { type: 'points', items: [
            'Otherwise the model wastes capacity predicting user prompts and system text',
            'It can bias the model toward imitating the prompt style',
            'Packing short examples improves GPU efficiency but needs correct attention masks',
          ] },
        ],
      },
    },
    {
      title: 'How much data do you need for supervised fine-tuning?',
      level: 'EASY', asked: 63, companies: ['Palo Alto Networks', 'Juniper', 'Zoho', 'Amazon', 'Cisco', 'Uber', 'Mphasis', 'Tesla', 'Adobe', 'Zoom', 'Red Hat', 'AMD', 'Databricks', 'MongoDB', 'Walmart'],
      answer: {
        summary: 'Quality and diversity beat quantity; start small and add targeted data.',
        blocks: [
          { type: 'points', items: [
            'A few hundred to a few thousand clean examples often suffice for style, format and narrow tasks',
            'Complex skills or new domains need more',
            'Train, inspect failures, add data where the model is weak',
            'Plot a learning curve; if it plateaus, more of the same data will not help',
          ] },
        ],
      },
    },
    {
      title: 'Can you use synthetic data for fine-tuning? What are the risks?',
      level: 'MEDIUM', asked: 55, companies: ['Nokia', 'Cisco', 'Twitter (X)', 'Nagarro', 'Morgan Stanley', 'Apple', 'Mphasis', 'SAP', 'Barclays', 'Airbnb', 'Nvidia', 'Texas Instruments', 'Samsung', 'VMware'],
      answer: {
        summary: 'Yes, a stronger model can generate or augment data, but filter it and test on real cases.',
        blocks: [
          { type: 'compare',
            left: { title: 'Risks', items: ['Errors and hallucinations copied in', 'Low diversity and style collapse', 'Model-collapse effects from repeated training on model output', 'Licensing limits on another provider\'s outputs'] },
            right: { title: 'Mitigation', items: ['Rule checks, LLM judges, deduplication, human sample review', 'Mix in real data', 'Evaluate on human-verified test cases'] } },
        ],
      },
    },
    {
      title: 'How do you split data and prevent contamination between training and evaluation sets?',
      level: 'MEDIUM', asked: 41, companies: ['Twitter (X)', 'Mphasis', 'Jio', 'Razorpay', 'Shopify', 'Accenture', 'IBM', 'PwC', 'Meta', 'Google', 'Visa', 'Persistent'],
      answer: {
        summary: 'Separate validation and test sets, deduplicate across splits and split by group or time when needed.',
        blocks: [
          { type: 'points', items: [
            'Validation for tuning and early stopping; a test set touched only for final reporting',
            'Exact and near-duplicate matching across splits (paraphrases inflate scores)',
            'Split by group (document, user, conversation) or by time for time-ordered data',
            'Check public benchmarks you report on are not in your training data',
          ] },
        ],
      },
    },
    {
      title: 'How do you govern training data for fine-tuning (licensing, PII, toxicity, consent)?',
      level: 'MEDIUM', asked: 36, companies: ['PayPal', 'Bosch', 'Mphasis', 'Paytm', 'ServiceNow', 'Nagarro', 'Texas Instruments', 'Nokia', 'Persistent', 'Arista', 'Intel', 'Ericsson'],
      answer: {
        summary: 'Track provenance, remove what you cannot use, and keep audit logs.',
        blocks: [
          { type: 'points', items: [
            'Provenance and licensing for every source; exclude data you have no right to train on',
            'Remove or mask personal and confidential data, secrets and credentials (models can memorize rare strings)',
            'Filter toxic or biased content as appropriate; respect consent and retention policies',
            'Audit logs of which dataset version produced which model',
          ] },
        ],
      },
    },
    {
      title: 'What should you consider when choosing the maximum sequence length for training?',
      level: 'MEDIUM', asked: 33, companies: ['Broadcom', 'MediaTek', 'Nagarro', 'Spotify', 'HPE', 'Flipkart', 'Huawei', 'Salesforce', 'HCL', 'Myntra', 'Qualcomm', 'Cisco', 'Paytm', 'Deloitte', 'Bosch'],
      answer: {
        summary: 'Cover your real inputs and outputs with the smallest length that works.',
        blocks: [
          { type: 'points', items: [
            'Truncation can cut off answers and teach the model to stop early',
            'Memory and compute grow with sequence length',
            'Handle outliers by filtering or splitting',
            'Use packing or length-grouped batching; match the context you will use at inference',
          ] },
        ],
      },
    },
    {
      title: 'What are the trade-offs between full fine-tuning, LoRA and QLoRA?',
      level: 'MEDIUM', asked: 85, companies: ['MongoDB', 'LinkedIn', 'GitLab', 'Snap', 'GitHub', 'Siemens', 'PhonePe', 'Stripe', 'PwC', 'Morgan Stanley', 'Myntra', 'Zomato', 'Google'],
      answer: {
        summary: 'Choose by budget, model size and how far the target behaviour is from the base model.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Full fine-tuning', text: 'Updates every weight. Highest capacity for big domain shifts, but most GPU memory, a full checkpoint per task and more forgetting.' },
            { title: 'LoRA', text: 'Trains small low-rank matrices (about 0.1% to 2% of parameters). Less memory, swappable adapters, less forgetting, quality close to full for most tasks.' },
            { title: 'QLoRA', text: 'LoRA on a 4-bit quantized frozen base. Lowest memory, slower steps, small possible quality drop; watch for regressions.' },
          ] },
        ],
      },
    },
    {
      title: 'How does LoRA work?',
      level: 'HARD', pro: true, asked: 88, companies: ['Wipro', 'Apple', 'Databricks', 'LTIMindtree', 'Mphasis', 'Adobe', 'MediaTek', 'Ericsson', 'AMD', 'ServiceNow', 'Airtel', 'Palo Alto Networks', 'MongoDB'],
      answer: {
        summary: 'Freeze W0 and learn a low-rank update B·A; only the small matrices get gradients.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Two small matrices', text: 'B (d by r) and A (r by k), with rank r much smaller than d and k' },
            { title: 'Forward pass', text: 'h = W0 x + (alpha / r) x B(A x)' },
            { title: 'Initialization', text: 'A random, B zero, so the adapter starts as a no-op' },
            { title: 'Training', text: 'Only A and B receive gradients, cutting trainable parameters and optimizer memory' },
            { title: 'Deployment', text: 'Merge B·A into W0 for zero extra latency, or keep adapters separate and swap per task' },
          ] },
        ],
      },
    },
    {
      title: 'How do you choose LoRA rank, alpha and dropout?',
      level: 'MEDIUM', asked: 57, companies: ['ServiceNow', 'Swiggy', 'Shopify', 'GitLab', 'Freshworks', 'Datadog', 'Persistent', 'Zoom', 'Myntra', 'GitHub', 'Morgan Stanley', 'EY', 'Jio'],
      answer: {
        summary: 'Rank sets capacity, alpha sets scale, dropout adds light regularization. Tune against validation and regression suites.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Rank r', text: '8 to 16 for style and format tasks; 32 to 128 for harder skills, with more parameters and overfitting risk.' },
            { title: 'Alpha', text: 'Dividing by r keeps the scale stable when rank changes. Commonly alpha = r or 2r; sweep with learning rate.' },
            { title: 'Dropout', text: 'For example 0.05; skip if your kernels require zero dropout.' },
          ] },
        ],
      },
    },
    {
      title: 'Which modules should LoRA target?',
      level: 'EASY', asked: 44, companies: ['Freshworks', 'Fortinet', 'AMD', 'Dell', 'Intel', 'Adobe', 'Deloitte', 'Wipro', 'Meesho', 'TCS', 'Spotify', 'MediaTek'],
      answer: {
        summary: 'Current practice targets all linear layers rather than only attention q and v.',
        blocks: [
          { type: 'compare',
            left: { title: 'Early practice', items: ['Attention query and value projections only'] },
            right: { title: 'Current practice', items: ['Query, key, value, output projections', 'Plus MLP gate, up and down projections', 'Better quality at the same rank for modest extra cost'] } },
          { type: 'tip', text: 'More targeted modules means more trainable parameters; lower the rank if memory is tight.' },
        ],
      },
    },
    {
      title: 'What is QLoRA, and what makes it memory-efficient?',
      level: 'HARD', pro: true, asked: 70, companies: ['Siemens', 'LinkedIn', 'Goldman Sachs', 'Samsung', 'EY', 'Nokia', 'Ericsson', 'Jio', 'GitLab', 'Uber', 'F5', 'Huawei', 'Wipro', 'GitHub'],
      answer: {
        summary: 'A 4-bit frozen base with higher-precision LoRA adapters, plus two memory tricks.',
        blocks: [
          { type: 'cards', items: [
            { title: '4-bit NormalFloat (NF4)', text: 'Data type designed for normally distributed weights; adapters train in BF16.' },
            { title: 'Double quantization', text: 'Quantizes the quantization constants too.' },
            { title: 'Paged optimizers', text: 'Use unified memory to absorb spikes and avoid out-of-memory crashes.' },
            { title: 'On-the-fly dequantization', text: 'Weights are dequantized to BF16 for compute; gradients flow only into adapters.' },
          ] },
        ],
      },
    },
    {
      title: 'What other parameter-efficient fine-tuning methods exist?',
      level: 'MEDIUM', asked: 38, companies: ['Juniper', 'Amazon', 'Samsung', 'Broadcom', 'Dell', 'Cloudflare', 'Palo Alto Networks', 'Wipro', 'Tech Mahindra', 'HCL', 'Mphasis', 'Texas Instruments', 'EY', 'Akamai'],
      answer: {
        summary: 'Adapters, prefix and prompt tuning, IA3 and DoRA; LoRA stays the default.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Adapters', text: 'Small bottleneck layers inside each transformer block.' },
            { title: 'Prefix and prompt tuning', text: 'Learned virtual tokens; very few parameters but weaker on hard tasks.' },
            { title: 'IA3', text: 'Learned scaling vectors on activations.' },
            { title: 'DoRA', text: 'Separates weight magnitude and direction for better quality than plain LoRA.' },
          ] },
          { type: 'tip', text: 'LoRA remains the default: simple, flexible, mergeable and widely supported.' },
        ],
      },
    },
    {
      title: 'How much GPU memory does full fine-tuning need?',
      level: 'HARD', pro: true, asked: 64, companies: ['ServiceNow', 'Juniper', 'JPMorgan', 'Capgemini', 'Twitter (X)', 'SAP', 'Meta', 'Oracle', 'Flipkart', 'MongoDB', 'Cisco', 'Apple'],
      answer: {
        summary: 'About 16 bytes per parameter with mixed precision and Adam, before activations.',
        blocks: [
          { type: 'cards', title: 'Per-parameter bytes', items: [
            { title: 'Weights', text: '2 bytes (BF16).' },
            { title: 'Gradients', text: '2 bytes.' },
            { title: 'FP32 master weights', text: '4 bytes.' },
            { title: 'Adam moments', text: '8 bytes (two FP32 states).' },
          ] },
          { type: 'tip', text: 'A 7B model needs roughly 112 GB before activations. LoRA cuts gradient and optimizer memory to the adapters; QLoRA also stores base weights at about 0.5 bytes per parameter.' },
        ],
      },
    },
    {
      title: 'You have 2,000 labeled examples and one 40 GB GPU. How do you fine-tune a 13B model?',
      level: 'HARD', pro: true, asked: 80, companies: ['Goldman Sachs', 'Cloudflare', 'Salesforce', 'Flipkart', 'LTIMindtree', 'Akamai', 'Cognizant', 'Ericsson', 'Airtel', 'Capgemini', 'Juniper', 'Accenture'],
      answer: {
        summary: 'Full fine-tuning is out (well over 200 GB). Use QLoRA; the 4-bit base is roughly 7 to 8 GB.',
        blocks: [
          { type: 'steps', title: 'Typical setup', items: [
            { title: 'Method', text: 'QLoRA, rank 16, alpha 32, adapters on all linear layers' },
            { title: 'Training', text: 'Learning rate about 2e-4, 2 to 3 epochs, small micro-batch with gradient accumulation' },
            { title: 'Memory', text: 'Gradient checkpointing, BF16 compute, max sequence length that covers your data' },
            { title: 'Evaluation', text: 'Hold out a validation split, compare to a strong prompting baseline, check general regressions' },
          ] },
          { type: 'tip', text: 'With only 2,000 examples, quality and overfitting control matter most. Say honestly if prompting plus retrieval would already be enough.' },
        ],
      },
    },
    {
      title: 'How do gradient checkpointing, gradient accumulation and mixed precision help?',
      level: 'MEDIUM', asked: 59, companies: ['ServiceNow', 'VMware', 'Goldman Sachs', 'Databricks', 'PhonePe', 'Meta', 'Mphasis', 'Dropbox', 'Morgan Stanley', 'Arista', 'Airbnb', 'Swiggy', 'Samsung', 'Nokia', 'Red Hat'],
      answer: {
        summary: 'Three standard ways to fit bigger models and batches in memory.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Gradient checkpointing', text: 'Stores some activations and recomputes the rest; about 20% to 30% more compute for large memory savings.' },
            { title: 'Gradient accumulation', text: 'Sums gradients over micro-batches before one optimizer step for a large effective batch.' },
            { title: 'Mixed precision', text: 'BF16 or FP16 halves activation memory and speeds math; BF16 needs no loss scaling, FP16 does.' },
          ] },
          { type: 'tip', text: 'Other savings: 8-bit or paged optimizers, FlashAttention, shorter sequences.' },
        ],
      },
    },
    {
      title: 'How do you train across multiple GPUs: data parallelism, FSDP, DeepSpeed ZeRO and model parallelism?',
      level: 'HARD', pro: true, asked: 54, companies: ['Broadcom', 'Airtel', 'Deloitte', 'Palo Alto Networks', 'Samsung', 'Uber', 'Texas Instruments', 'AMD', 'Visa', 'Qualcomm', 'Zoom', 'Snap', 'Mphasis'],
      answer: {
        summary: 'Replicate, shard or split the model, and mind communication cost.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Data parallelism', text: 'Replicates the model per GPU and splits the batch; every GPU holds full weights, gradients and optimizer states.' },
            { title: 'FSDP and ZeRO', text: 'Shard optimizer states (stage 1), gradients (stage 2) and parameters (stage 3).' },
            { title: 'Tensor parallelism', text: 'Splits individual matrix operations across GPUs.' },
            { title: 'Pipeline parallelism', text: 'Splits layers into stages.' },
          ] },
          { type: 'tip', text: 'Fast interconnects (NVLink, InfiniBand) and overlapping communication with compute are key.' },
        ],
      },
    },
    {
      title: 'Which libraries and tools do you use for fine-tuning?',
      level: 'EASY', asked: 47, companies: ['EY', 'SAP', 'Dell', 'Cognizant', 'MongoDB', 'MediaTek', 'Datadog', 'Cisco', 'Mphasis', 'Juniper', 'Nvidia', 'Snowflake'],
      answer: {
        summary: 'Hugging Face Transformers, PEFT, TRL and bitsandbytes are the standard stack.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Core stack', text: 'Transformers, PEFT (LoRA, QLoRA), TRL (SFT, DPO), bitsandbytes (quantization).' },
            { title: 'Wrappers', text: 'Axolotl, LLaMA-Factory, Unsloth (optimized kernels for speed and memory).' },
            { title: 'Scaling and tracking', text: 'Accelerate, FSDP, DeepSpeed; Weights and Biases or MLflow.' },
          ] },
        ],
      },
    },
    {
      title: 'How would you serve many LoRA adapters on one base model?',
      level: 'HARD', pro: true, asked: 51, companies: ['Nokia', 'Netflix', 'Dell', 'Atlassian', 'Mphasis', 'Tech Mahindra', 'Accenture', 'Apple', 'Cloudflare', 'LTIMindtree', 'Zoho', 'Cisco'],
      answer: {
        summary: 'Load the base once and apply the right small adapter per request.',
        blocks: [
          { type: 'compare',
            left: { title: 'Benefits', items: ['Tenants and tasks share expensive base weights', 'Adapters are small to store and hot-swap', 'vLLM supports multi-LoRA batching'] },
            right: { title: 'Considerations', items: ['Adapter loading and caching (GPU memory for hot adapters)', 'Small per-request overhead versus merged', 'Routing requests to the right adapter'] } },
          { type: 'tip', text: 'If one adapter serves most traffic, merge it into the base for the lowest latency.' },
        ],
      },
    },
    {
      title: 'Can LoRA teach a model new knowledge?',
      level: 'MEDIUM', asked: 62, companies: ['Qualcomm', 'PayPal', 'Jio', 'Datadog', 'Snap', 'Amazon', 'GitHub', 'Swiggy', 'Tesla', 'Myntra', 'Morgan Stanley', 'Walmart', 'JPMorgan', 'Deloitte'],
      answer: {
        summary: 'LoRA and SFT mainly shape behaviour; fact memorization is unreliable and hard to update.',
        blocks: [
          { type: 'points', items: [
            'It can add some facts but may encourage confident hallucination about half-learned facts',
            'For large or changing knowledge, use retrieval',
            'Continued pretraining only when you need broad domain vocabulary and have lots of data',
            'Measure factual recall on held-out questions',
          ] },
        ],
      },
    },
    {
      title: 'Why can\'t we just use supervised fine-tuning for alignment?',
      level: 'MEDIUM', asked: 46, companies: ['Walmart', 'Freshworks', 'Infosys', 'Persistent', 'Paytm', 'LinkedIn', 'Nokia', 'Dropbox', 'Snowflake', 'Myntra', 'Stripe', 'Razorpay', 'JPMorgan', 'Swiggy', 'Lenovo'],
      answer: {
        summary: 'SFT imitates demonstrations but never learns what to avoid or which of two answers is better.',
        blocks: [
          { type: 'points', items: [
            'It only sees good examples',
            'Writing ideal answers for every situation is expensive; ranking two answers is easier and more reliable for humans',
            'Preference methods push toward better responses and away from worse ones, shaping helpfulness, honesty, safety and tone',
          ] },
        ],
      },
    },
    {
      title: 'Walk me through how RLHF works end to end.',
      level: 'HARD', pro: true, asked: 79, companies: ['Wipro', 'Intel', 'Capgemini', 'Atlassian', 'Samsung', 'Fortinet', 'Paytm', 'Salesforce', 'IBM', 'Meta', 'PayPal', 'Uber', 'Netflix', 'Cisco'],
      answer: {
        summary: 'SFT, then a reward model, then PPO with a KL penalty. Effective but expensive and unstable.',
        blocks: [
          { type: 'steps', items: [
            { title: 'SFT', text: 'Fine-tune on high-quality instruction and response data for a starting policy' },
            { title: 'Reward model', text: 'Humans rank several responses per prompt; train a scorer so preferred ones get higher rewards' },
            { title: 'RL (typically PPO)', text: 'Generate, score with the reward model, update the policy while a KL penalty keeps it near the SFT reference' },
          ] },
          { type: 'tip', text: 'Needs several models in memory, careful tuning and good preference data.' },
        ],
      },
    },
    {
      title: 'How is a reward model trained, and what can go wrong?',
      level: 'HARD', pro: true, asked: 43, companies: ['Barclays', 'JPMorgan', 'Razorpay', 'HPE', 'Cisco', 'Snowflake', 'Walmart', 'Freshworks', 'MediaTek', 'PayPal', 'AMD', 'Zomato', 'EY'],
      answer: {
        summary: 'A language model with a scalar head, trained on preference pairs with a Bradley-Terry style loss.',
        blocks: [
          { type: 'compare',
            left: { title: 'Training', items: ['Probability chosen beats rejected = sigmoid of the score difference'] },
            right: { title: 'Problems', items: ['Noisy or inconsistent labels', 'Bias toward longer or more confident answers', 'Poor generalization outside training distribution', 'Reward hacking by the policy'] } },
          { type: 'tip', text: 'Evaluate on held-out pairs, check annotator agreement and refresh as the policy changes.' },
        ],
      },
    },
    {
      title: 'What is PPO doing in RLHF, and what does the KL penalty do?',
      level: 'HARD', pro: true, asked: 52, companies: ['Google', 'Ericsson', 'Zoom', 'Mphasis', 'Akamai', 'EY', 'Intel', 'Snowflake', 'Apple', 'PhonePe', 'Texas Instruments', 'Barclays', 'Spotify', 'Netflix'],
      answer: {
        summary: 'PPO updates the policy with clipped, advantage-based steps; the KL penalty stops it drifting from the reference model.',
        blocks: [
          { type: 'cards', items: [
            { title: 'PPO', text: 'Uses reward and an advantage estimate (from a learned critic); ratio clipping stops any single update changing the policy too much.' },
            { title: 'KL penalty', text: 'Subtracts a term proportional to divergence from the frozen reference, preventing gibberish and reward-model exploitation.' },
            { title: 'Tuning the weight', text: 'Too small invites reward hacking; too large prevents learning. Some pipelines adapt it to a target KL.' },
          ] },
        ],
      },
    },
    {
      title: 'What is DPO, and how does it work?',
      level: 'HARD', pro: true, asked: 84, companies: ['Accenture', 'Persistent', 'Flipkart', 'Cisco', 'ServiceNow', 'Freshworks', 'SAP', 'GitLab', 'Jio', 'Salesforce', 'PhonePe', 'Ericsson', 'Samsung', 'Adobe'],
      answer: {
        summary: 'Direct Preference Optimization trains on preference pairs without a reward model or RL loop.',
        blocks: [
          { type: 'points', items: [
            'Data: (prompt, chosen response, rejected response)',
            'Loss: negative log-sigmoid of beta times the difference of policy-over-reference log-probability ratios',
            'Beta controls deviation from the reference; lower beta allows larger changes',
            'Needs a reliable label per pair; often start from an SFT model matching the data distribution',
          ] },
        ],
      },
    },
    {
      title: 'Why did DPO largely replace PPO-based RLHF in many pipelines, and when is PPO still better?',
      level: 'HARD', pro: true, asked: 58, companies: ['Wipro', 'Nvidia', 'Google', 'Snap', 'Salesforce', 'Samsung', 'F5', 'Freshworks', 'Oracle', 'Dell', 'Juniper', 'Microsoft', 'Zoho'],
      answer: {
        summary: 'DPO is simpler, cheaper and more stable, but limited to offline data.',
        blocks: [
          { type: 'compare',
            left: { title: 'DPO', items: ['Supervised-style loss', 'No reward model, critic or sampling loop', 'Cannot explore new outputs; sensitive to noisy pairs and length bias', 'May lower likelihood of both chosen and rejected'] },
            right: { title: 'PPO and GRPO (online RL)', items: ['Improve on the model\'s own samples', 'Win with a strong reward signal', 'E.g. math and code with verifiable rewards'] } },
        ],
      },
    },
    {
      title: 'What are KTO, ORPO and IPO, and how do they differ from DPO?',
      level: 'HARD', pro: true, asked: 35, companies: ['Texas Instruments', 'Amazon', 'Databricks', 'Zoho', 'Airtel', 'Cloudflare', 'Uber', 'PwC', 'Ericsson', 'Jio', 'MediaTek', 'PayPal', 'Persistent', 'Swiggy', 'GitHub'],
      answer: {
        summary: 'Variants that change the data format or objective; compare them empirically on your eval set.',
        blocks: [
          { type: 'cards', items: [
            { title: 'KTO', text: 'Learns from unpaired good-or-bad labels (thumbs up and down) instead of pairs.' },
            { title: 'ORPO', text: 'Folds a preference penalty into the SFT objective: one stage, no reference model.' },
            { title: 'IPO', text: 'Regularized form of the DPO objective to reduce overfitting to preference data.' },
          ] },
        ],
      },
    },
    {
      title: 'What is GRPO, and how does it differ from PPO?',
      level: 'HARD', pro: true, asked: 73, companies: ['PayPal', 'Cognizant', 'Meesho', 'Meta', 'Paytm', 'PwC', 'Swiggy', 'Uber', 'Barclays', 'LinkedIn', 'Tesla', 'F5'],
      answer: {
        summary: 'Group Relative Policy Optimization uses group-relative rewards as advantages, with no critic model.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Sample a group', text: 'Several responses per prompt' },
            { title: 'Score them', text: 'Reward each response' },
            { title: 'Relative advantage', text: 'Reward minus group mean, often divided by standard deviation' },
          ] },
          { type: 'tip', text: 'Example: rewards 1, 0, 0, 1 have mean 0.5 and std 0.5, giving advantages +1, -1, -1, +1. Lower memory than PPO, but needs several samples per prompt and the signal vanishes if all responses score the same. Keeps PPO-style clipping and usually a KL penalty.' },
        ],
      },
    },
    {
      title: 'What is RLVR (reinforcement learning with verifiable rewards), and when should you use it instead of a learned reward model?',
      level: 'HARD', pro: true, asked: 56, companies: ['Dropbox', 'Lenovo', 'Tech Mahindra', 'Nokia', 'Siemens', 'Ola', 'Arista', 'TCS', 'Ericsson', 'Texas Instruments', 'Honeywell', 'HCL'],
      answer: {
        summary: 'A programmatic checker is the reward. Use it whenever correctness can be verified automatically.',
        blocks: [
          { type: 'compare',
            left: { title: 'RLVR', items: ['Unit tests for code, exact-answer matching for math, format validators', 'Cheap and objective', 'Removes the reward-model exploitation failure mode'] },
            right: { title: 'Learned reward or preference tuning', items: ['Subjective qualities: helpfulness, tone, safety', 'Combine both for tasks with verifiable and subjective parts'] } },
        ],
      },
    },
    {
      title: 'What is reward hacking, and how do you detect and mitigate it?',
      level: 'HARD', pro: true, asked: 50, companies: ['Mphasis', 'TCS', 'Razorpay', 'HCL', 'Juniper', 'Microsoft', 'Walmart', 'Samsung', 'NetApp', 'Infosys', 'Airbnb', 'PayPal', 'Visa', 'Tech Mahindra', 'IBM'],
      answer: {
        summary: 'The policy scores high without doing the intended task.',
        blocks: [
          { type: 'compare',
            left: { title: 'Detect', items: ['Training reward diverging from held-out eval or human ratings', 'Rising response length, KL spikes, odd repeated patterns', 'Falling business metrics such as more escalations'] },
            right: { title: 'Mitigate', items: ['Stronger or ensemble reward models', 'KL regularization, length normalization or penalties', 'Deterministic checkers for hard constraints', 'Adversarial examples in reward-model training, periodic human audits'] } },
          { type: 'tip', text: 'Typical hacks: very long answers, flattery, formatting tricks, exploiting checker bugs.' },
        ],
      },
    },
    {
      title: 'How do you collect and improve preference data?',
      level: 'MEDIUM', asked: 40, companies: ['Samsung', 'Tech Mahindra', 'Nokia', 'Nvidia', 'F5', 'Huawei', 'Cisco', 'Oracle', 'Airtel', 'Uber', 'Zoho', 'Capgemini'],
      answer: {
        summary: 'Mix human, product and AI feedback, with strong quality controls.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Sources', text: 'Human rankings, product signals (thumbs, edits, regenerations), AI feedback (RLAIF) judged against written principles.' },
            { title: 'Quality controls', text: 'Clear guidelines, annotator calibration, remove ties and noisy pairs, balance length, vary prompts and difficulty.' },
            { title: 'On-policy pairs', text: 'Sampled from the model being trained; verify AI-judge labels on a human-checked sample.' },
          ] },
        ],
      },
    },
    {
      title: 'What are rejection sampling and best-of-n fine-tuning?',
      level: 'MEDIUM', asked: 34, companies: ['Dropbox', 'Atlassian', 'EY', 'IBM', 'Morgan Stanley', 'GitLab', 'HPE', 'Persistent', 'Amazon', 'Zomato', 'Myntra', 'Fortinet', 'Microsoft', 'Meesho', 'ServiceNow'],
      answer: {
        summary: 'Sample several responses, keep the best, and run plain SFT on them.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Sample', text: 'Several responses per prompt' },
            { title: 'Score', text: 'Reward model or checker' },
            { title: 'Keep the best', text: 'Or those above a threshold' },
            { title: 'SFT', text: 'Fine-tune on them; repeat in rounds' },
          ] },
          { type: 'tip', text: 'Simple, stable and a strong baseline. Best-of-n can also run at inference time, trading compute for quality.' },
        ],
      },
    },
    {
      title: 'How would you design a preference-tuning pipeline for a product LLM?',
      level: 'HARD', pro: true, asked: 49, companies: ['Myntra', 'Red Hat', 'Airtel', 'Nvidia', 'Spotify', 'Salesforce', 'JPMorgan', 'Cognizant', 'Snap', 'LinkedIn', 'Bosch', 'Tech Mahindra', 'Fortinet', 'PwC', 'Twilio'],
      answer: {
        summary: 'SFT first, then labeled preferences, DPO or RLVR, and a gradual rollout.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Start from a good SFT model', text: 'Define behaviours to improve and metrics' },
            { title: 'Collect pairs', text: 'Real-usage prompts, multiple candidates, preferences from humans, product signals or a calibrated AI judge; clean the pairs' },
            { title: 'Train', text: 'DPO (or similar), or RLVR for verifiable parts; keep a KL or reference constraint' },
            { title: 'Evaluate', text: 'Held-out preferences, task metrics, safety, general regression suite' },
            { title: 'Roll out', text: 'Gradually with monitoring and rollback; feed failures back into the data' },
          ] },
        ],
      },
    },
    {
      title: 'Which hyperparameters matter most in fine-tuning, and what are typical values?',
      level: 'MEDIUM', asked: 67, companies: ['Nokia', 'Honeywell', 'IBM', 'Huawei', 'Goldman Sachs', 'Deloitte', 'Google', 'Slack', 'Myntra', 'Datadog', 'LTIMindtree', 'PwC', 'Fortinet', 'GitLab'],
      answer: {
        summary: 'Learning rate is the most sensitive; tune on validation metrics and change one thing at a time.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Learning rate', text: 'About 1e-5 to 5e-5 for full fine-tuning; 1e-4 to 2e-4 for LoRA or QLoRA.' },
            { title: 'Epochs', text: 'Usually 1 to 3; more on small data leads to memorization.' },
            { title: 'Batch, warmup, schedule', text: 'Effective batch = micro-batch x accumulation x GPUs; warmup a few percent of steps; cosine or linear decay; weight decay.' },
            { title: 'LoRA settings', text: 'Rank, alpha, target modules.' },
          ] },
          { type: 'tip', text: 'Fix random seeds so runs are comparable.' },
        ],
      },
    },
    {
      title: 'What is the role of warmup and learning-rate scheduling?',
      level: 'EASY', asked: 37, companies: ['Meesho', 'EY', 'Zoom', 'Stripe', 'Datadog', 'KPMG', 'Snap', 'Honeywell', 'Barclays', 'GitHub', 'ServiceNow', 'Airbnb', 'Freshworks', 'Tesla'],
      answer: {
        summary: 'Warmup avoids early instability; decay lets the model settle.',
        blocks: [
          { type: 'compare',
            left: { title: 'Warmup', items: ['Ramps the rate up from near zero', 'Avoids large updates while Adam moments are still noisy'] },
            right: { title: 'Decay (cosine or linear)', items: ['Lowers the rate later', 'Model settles instead of bouncing around'] } },
          { type: 'tip', text: 'Too high a peak rate causes loss spikes and forgetting; too low wastes compute and underfits.' },
        ],
      },
    },
    {
      title: 'How do you tell if a fine-tune is overfitting, and what do you do?',
      level: 'MEDIUM', asked: 55, companies: ['Ola', 'Shopify', 'Visa', 'Databricks', 'HPE', 'SAP', 'GitLab', 'Zomato', 'GitHub', 'Texas Instruments', 'Swiggy', 'Palo Alto Networks', 'Bosch', 'Red Hat'],
      answer: {
        summary: 'Training loss keeps falling while validation loss flattens or rises.',
        blocks: [
          { type: 'compare',
            left: { title: 'Signs', items: ['Validation loss flat or rising', 'Repetitive outputs or copied training examples', 'Fails on rephrased prompts'] },
            right: { title: 'Fixes', items: ['Pick the best-validation checkpoint', 'Fewer epochs, lower learning rate or LoRA rank', 'Dropout or weight decay', 'More diverse data'] } },
          { type: 'tip', text: 'Evaluate with prompts phrased differently from the training set.' },
        ],
      },
    },
    {
      title: 'How do you detect and mitigate catastrophic forgetting?',
      level: 'HARD', pro: true, asked: 61, companies: ['Microsoft', 'MediaTek', 'Broadcom', 'NetApp', 'Wipro', 'LTIMindtree', 'Netflix', 'Salesforce', 'Uber', 'Barclays', 'HCL', 'ServiceNow', 'SAP'],
      answer: {
        summary: 'Compare general capabilities before and after tuning; use parameter-efficient methods and replay.',
        blocks: [
          { type: 'compare',
            left: { title: 'Detect', items: ['Broad suite before and after: MMLU-style questions, instruction following, safety, multilingual', 'A significant drop signals forgetting'] },
            right: { title: 'Mitigate', items: ['LoRA or other PEFT that freezes base weights', 'Low learning rate, fewer epochs, smaller rank', 'Replay: mix general instruction data into the tuning set', 'Regularization toward the base model'] } },
          { type: 'tip', text: 'Less forgetting is not none. High-rank LoRA or many epochs on narrow data can still erode abilities; keep the regression suite in every release gate.' },
        ],
      },
    },
    {
      title: 'Your training loss is not decreasing, spikes, or becomes NaN. How do you debug it?',
      level: 'HARD', pro: true, asked: 68, companies: ['Cisco', 'Freshworks', 'Shopify', 'Persistent', 'Snap', 'Barclays', 'Adobe', 'MediaTek', 'Lenovo', 'Morgan Stanley', 'Arista', 'PwC', 'LinkedIn'],
      answer: {
        summary: 'Check data first, then learning rate, then try to overfit a tiny subset.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Data and labels', text: 'Correct chat template, loss masking, no empty or garbled targets, sensible token counts, shuffled data' },
            { title: 'Learning rate', text: 'Usual culprit: lower it, add warmup, use gradient clipping; for FP16 check loss scaling or switch to BF16' },
            { title: 'Overfit a tiny set', text: 'If it cannot memorize 20 examples, there is a bug in the code or setup' },
            { title: 'Inspect internals', text: 'Gradient norms, adapters actually receiving gradients, compare to a known-good configuration' },
          ] },
        ],
      },
    },
    {
      title: 'Training loss looks fine but the model\'s outputs are bad, or it never stops generating. What do you check?',
      level: 'HARD', pro: true, asked: 59, companies: ['LTIMindtree', 'ServiceNow', 'F5', 'Qualcomm', 'Cisco', 'Palo Alto Networks', 'Paytm', 'Samsung', 'Snap', 'HPE', 'Deloitte', 'Barclays', 'Zoom', 'Huawei', 'Airtel'],
      answer: {
        summary: 'Usually a template or end-of-sequence token problem rather than the loss.',
        blocks: [
          { type: 'points', items: [
            'Same chat template in training and inference; the end-of-turn or EOS token must be in the training targets and unmasked, or the model learns not to stop',
            'Decoding settings (temperature, max tokens, stop sequences) and training versus serving prompt mismatch',
            'Truncation cutting off answers, duplicated or contradictory examples, labels that do not reflect desired behaviour',
            'Evaluate generations on real examples; loss alone does not measure usefulness',
          ] },
        ],
      },
    },
    {
      title: 'How do you evaluate a fine-tuned model?',
      level: 'MEDIUM', asked: 72, companies: ['Tech Mahindra', 'Nokia', 'LTIMindtree', 'Ericsson', 'Airtel', 'IBM', 'Visa', 'EY', 'Freshworks', 'Nvidia', 'Myntra', 'Deloitte', 'Lenovo', 'HCL'],
      answer: {
        summary: 'Task metrics on a clean test set, baselines, a regression suite and online checks.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Task metrics', text: 'Held-out test set: exact match, F1, pass rate, schema validity, or LLM-judge plus human rubric.' },
            { title: 'Baselines', text: 'Base model with a good prompt, with and without retrieval, and the previous production version.' },
            { title: 'Regression suite', text: 'General capabilities, instruction following, safety, refusals, critical edge cases.' },
            { title: 'Online checks', text: 'Shadow traffic, canary, user feedback before full rollout.' },
          ] },
        ],
      },
    },
    {
      title: 'What should a promotion gate for a new fine-tuned model include?',
      level: 'HARD', pro: true, asked: 39, companies: ['Myntra', 'F5', 'Oracle', 'Accenture', 'Tech Mahindra', 'Deloitte', 'Netflix', 'Broadcom', 'Meta', 'Amazon', 'Nokia', 'PayPal', 'Ericsson', 'Wipro'],
      answer: {
        summary: 'Quality thresholds, no regressions, operational checks and full traceability.',
        blocks: [
          { type: 'points', items: [
            'Minimum scores on the task test set and no significant drop on regression and safety suites, with confidence intervals',
            'Latency, cost and format checks (schema validity, stop behaviour), plus human review of sampled outputs',
            'Traceability: dataset version, code commit, hyperparameters and base model in a registry',
            'A tested rollback path to the previous model',
          ] },
        ],
      },
    },
    {
      title: 'Merge the adapter or keep it separate? How do you deploy a fine-tuned model?',
      level: 'MEDIUM', asked: 53, companies: ['Shopify', 'Tesla', 'JPMorgan', 'Akamai', 'NetApp', 'TCS', 'Barclays', 'Apple', 'Uber', 'Meta', 'Ericsson', 'Flipkart', 'Texas Instruments', 'Twitter (X)'],
      answer: {
        summary: 'Merge for lowest latency and one artifact; keep separate to share a base across tasks or tenants.',
        blocks: [
          { type: 'points', items: [
            'Quantize the merged model after checking quality: AWQ or GPTQ for GPU servers, GGUF for local runtimes',
            'Roll out behind a feature flag or canary with monitoring of quality, latency and cost',
            'Keep the previous version warm for rollback',
          ] },
        ],
      },
    },
    {
      title: 'How do you estimate the cost and time of a fine-tuning run?',
      level: 'HARD', pro: true, asked: 45, companies: ['Texas Instruments', 'Freshworks', 'Cisco', 'Juniper', 'Jio', 'Palo Alto Networks', 'Accenture', 'Dropbox', 'LTIMindtree', 'KPMG', 'Apple', 'LinkedIn', 'Airtel', 'Stripe', 'Snap'],
      answer: {
        summary: 'Full fine-tuning compute is about 6 x parameters x tokens FLOPs.',
        blocks: [
          { type: 'tip', text: 'Example: 7B model, 10M tokens, 3 epochs: 6 x 7e9 x 3e7 is about 1.3e18 FLOPs, roughly 3.5 GPU-hours at an effective 100 TFLOPs.' },
          { type: 'points', title: 'Adjustments', items: [
            'LoRA: fewer weight-gradient computations, but forward and backward through the base still dominate',
            'QLoRA dequantization overhead; gradient checkpointing recompute (about 30% more)',
            'Realistic GPU utilization is often 30% to 50%',
            'Add evaluation runs, sweeps, data prep and storage; cut spend with QLoRA, spot instances with frequent checkpoints, smaller models',
          ] },
        ],
      },
    },
    {
      title: 'When would you use a managed fine-tuning service instead of training yourself?',
      level: 'EASY', asked: 42, companies: ['Persistent', 'Meta', 'Palo Alto Networks', 'Amazon', 'Accenture', 'Texas Instruments', 'Flipkart', 'Goldman Sachs', 'Ericsson', 'Barclays', 'Myntra', 'Visa', 'Akamai', 'Snowflake'],
      answer: {
        summary: 'Managed is quick for simple gains; self-hosting gives control and scale economics.',
        blocks: [
          { type: 'compare',
            left: { title: 'Managed service', items: ['Quick to start, little infrastructure', 'Enough for format, tone or classification on hosted models'] },
            right: { title: 'Self-hosted', items: ['Control over base model and data residency', 'Advanced methods (custom losses, preference tuning)', 'Cost at scale and freedom to move providers'] } },
          { type: 'tip', text: 'Consider privacy terms, portability (often you cannot export a provider-tuned model), lock-in and expected inference volume.' },
        ],
      },
    },
    {
      title: 'When would you distill a model instead of fine-tuning it directly?',
      level: 'MEDIUM', asked: 44, companies: ['Arista', 'JPMorgan', 'Akamai', 'Cloudflare', 'Apple', 'Meta', 'Tech Mahindra', 'Juniper', 'PayPal', 'F5', 'Fortinet', 'Snap', 'Walmart', 'Zoho', 'KPMG'],
      answer: {
        summary: 'Fine-tuning adapts behaviour; distillation transfers a large teacher into a smaller student to cut latency and cost.',
        blocks: [
          { type: 'steps', title: 'Common recipe', items: [
            { title: 'Generate', text: 'Strong model produces and filters high-quality task outputs' },
            { title: 'Fine-tune a small model', text: 'Train the student on them' },
            { title: 'Evaluate', text: 'On human-verified data' },
          ] },
          { type: 'tip', text: 'Choose it when cost or latency is the bottleneck and the teacher is good enough. Check the teacher\'s license terms for training use.' },
        ],
      },
    },
    {
      title: 'How do you version and govern fine-tuned models?',
      level: 'MEDIUM', asked: 37, companies: ['ServiceNow', 'Apple', 'Infosys', 'PayPal', 'TCS', 'Nvidia', 'Netflix', 'Capgemini', 'Zoho', 'Airtel', 'Dell', 'AMD', 'Ericsson', 'Visa'],
      answer: {
        summary: 'Version everything that determines the model and gate promotion through a registry.',
        blocks: [
          { type: 'points', items: [
            'Base checkpoint, dataset snapshot and provenance, code commit, hyperparameters, seeds, evaluation results',
            'Model registry with stages (candidate, staging, production), access controls and approval steps',
            'Audit logs: which model produced an output and which data it was trained on',
            'A policy for retraining, deprecation and data deletion requests',
          ] },
        ],
      },
    },
    {
      title: 'What are the privacy risks of fine-tuning on private data, and how do you reduce them?',
      level: 'HARD', pro: true, asked: 48, companies: ['NetApp', 'Juniper', 'Jio', 'Huawei', 'Nokia', 'Oracle', 'Salesforce', 'Atlassian', 'Adobe', 'Fortinet', 'Nagarro', 'Mphasis', 'MediaTek', 'LTIMindtree', 'Flipkart'],
      answer: {
        summary: 'Models can memorize and reproduce rare strings, especially with many epochs or small datasets.',
        blocks: [
          { type: 'points', title: 'Mitigations', items: [
            'Remove or mask sensitive data before training; deduplicate',
            'Limit epochs; test for memorization with extraction probes',
            'Restrict who can query the model',
            'Differential privacy training where required (some quality cost)',
            'Isolate tenants\' data and adapters; clear retention and deletion process',
          ] },
        ],
      },
    },
  ],
};