// Topic: AI Agents and Tool Calling (AI category). Copy this file to add another topic, then import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js

export const aiAgents = {
  name: 'AI Agents and Tool Calling',
  slug: 'ai-agents',
  questions: [
    {
      title: 'What is an AI agent?',
      level: 'EASY',
      asked: 67,
      companies: ['Deloitte', 'Anthropic', 'Google DeepMind', 'OpenAI'],
      answer: {
        summary: 'An agent is an AI system that pursues a goal by choosing actions and tools, observing results and repeating until done.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Normal LLM', items: ['Mostly generates an answer', 'One prompt in, one response out', 'Cannot act on the world'] },
            right: { title: 'AI agent', items: ['Understands a goal', 'Decides which tools and actions are needed', 'Observes results and picks the next action', 'Continues until the goal is completed'] },
          },
        ],
      },
    },
    {
      title: 'Agent vs Chatbot vs Workflow: what is the difference?',
      level: 'EASY',
      asked: 49,
      companies: [],
      answer: {
        summary: 'A workflow follows a fixed path, a chatbot mainly talks, and an agent decides its own next step.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Workflow', text: 'Predefined path, developer controls the flow. Predictable, easy to test, usually cheaper.' },
              { title: 'Agent', text: 'Dynamic path, the LLM influences the flow. Flexible, harder to test, can burn more tokens.' },
              { title: 'Chatbot', text: 'Mainly responds to the user. Conversation-focused, may not use tools, user drives each step.' },
            ],
          },
          { type: 'tip', text: 'Example workflow: get resume → extract text → calculate skills → generate report. Same steps every time.' },
        ],
      },
    },
    {
      title: 'What are the different types of workflows?',
      level: 'EASY',
      asked: 55,
      companies: ['Accenture', 'Cohere'],
      answer: {
        summary: 'Seven common patterns, from a fixed chain up to a fully dynamic agent loop.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Sequential chain', text: 'Output of one LLM call feeds the next. Use for clear step-by-step tasks.' },
              { title: 'Conditional', text: 'A router picks the path based on rules or conditions.' },
              { title: 'Parallelization', text: 'Independent tasks run at once and an aggregator combines outputs.' },
              { title: 'Orchestrator–worker', text: 'Orchestrator splits the task, workers execute, results are merged. Use when subtasks cannot be predefined.' },
              { title: 'Evaluator–optimizer', text: 'One LLM generates, another critiques, repeat until quality is met.' },
              { title: 'Agent loop', text: 'LLM picks a tool, observes the result, decides again. Next step depends on the last result.' },
              { title: 'Human-in-the-loop', text: 'Workflow pauses until a person approves, rejects or adds information.' },
            ],
          },
        ],
      },
    },
    {
      title: 'Explain the architecture of an AI agent.',
      level: 'MEDIUM',
      asked: 50,
      companies: ['Google', 'JPMorgan', 'Calix'],
      answer: {
        summary: 'An LLM reasons, a planner breaks down the goal, tools act, memory keeps context, and a Think–Act–Observe loop ties it together.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'User input / goal', text: 'The task given to the agent' },
              { title: 'Planner / reasoning engine', text: 'Understands the goal, breaks it into steps, decides what to do' },
              { title: 'Tools and memory', text: 'APIs, search, databases, code execution; plus conversation history and useful facts' },
              { title: 'Execution and feedback', text: 'Run the action, observe the result, adjust the next step' },
              { title: 'Output', text: 'Return the final result to the user' },
            ],
          },
        ],
      },
    },
    {
      title: 'What are the components of an agent?',
      level: 'EASY',
      asked: 33,
      companies: ['Wells Fargo'],
      answer: {
        summary: 'Model, tools, agent loop, memory, and guardrails.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Model', text: 'LLM or reasoning model that interprets input and picks the next step.' },
              { title: 'Tools', text: 'Functions, APIs, search engines, databases to read data or take actions.' },
              { title: 'Agent loop', text: 'Planning and orchestration: observe → think → act → repeat.' },
              { title: 'Memory', text: 'Short-term for the current task, long-term (vector stores, knowledge bases) for past facts.' },
              { title: 'Instructions and guardrails', text: 'System prompts, rules, permissions and human approvals that prevent risky actions.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What are goal decomposition and task planning?',
      level: 'MEDIUM',
      asked: 45,
      companies: ['Google', 'Amazon', 'Microsoft', 'Anthropic', 'OpenAI'],
      answer: {
        summary: 'Decomposition splits a big goal into subtasks; planning decides their order, dependencies and tools.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Goal decomposition', items: ['Break a complex task into small subtasks', 'Each subtask is solvable step by step'] },
            right: { title: 'Task planning', items: ['Decide execution order', 'Identify dependencies', 'Select tools', 'Reach the goal efficiently'] },
          },
        ],
      },
    },
    {
      title: 'What is orchestration in agentic systems?',
      level: 'EASY',
      asked: 40,
      companies: ['Google', 'Amazon', 'Microsoft', 'OpenAI', 'Anthropic', 'LangChain'],
      answer: {
        summary: 'Orchestration is the real-time coordination of tasks that keeps the workflow moving.',
        blocks: [
          {
            type: 'points',
            title: 'What it does',
            items: ['Coordinates and executes the actual tasks', 'Handles state between steps', 'Enforces rules and stop conditions', 'Decides what runs next'],
          },
        ],
      },
    },
    {
      title: 'Describe one turn of the agent loop.',
      level: 'MEDIUM',
      asked: 48,
      companies: ['OpenAI', 'Anthropic', 'Google', 'LangChain'],
      answer: {
        summary: 'One turn is a single cycle: gather context, reason, act, then record the outcome for the next turn.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Assemble context', text: 'Harness collects system instructions, user request, tool list, prior messages and tool outputs' },
              { title: 'Reason', text: 'Model decides: call a tool, ask for help, or give the final answer' },
              { title: 'Act', text: 'If a tool is chosen, the system runs it (search, API call)' },
              { title: 'Observe and check stop rules', text: 'Result is appended to history; loop exits when the task is done' },
            ],
          },
        ],
      },
    },
    {
      title: 'How would you write a minimal tool-calling agent loop?',
      level: 'MEDIUM',
      asked: 34,
      companies: ['OpenAI', 'Anthropic', 'LangChain'],
      answer: {
        summary: 'A bounded while/for loop: send history and tool definitions, run requested tools, append outputs, stop on a final answer.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Define and bind tools', text: 'Give each tool a schema (name, description, typed args) and bind them to the model' },
              { title: 'Call the model', text: 'Send the message history; append the model reply to history' },
              { title: 'Check stop condition', text: 'No tool calls in the reply means it is the final answer: return it' },
              { title: 'Act and observe', text: 'Run each requested tool, append a tool message carrying the tool call ID' },
              { title: 'Repeat with a cap', text: 'Loop again, but enforce max_turns so it cannot run forever' },
            ],
          },
          { type: 'tip', text: 'Always mention the max-turns guard. It is the simplest defence against infinite loops.' },
        ],
      },
    },
    {
      title: 'What is ReAct, and how does it work?',
      level: 'MEDIUM',
      asked: 52,
      companies: ['Cognition AI', 'CrewAI', 'LlamaIndex', 'AutoGPT'],
      answer: {
        summary: 'ReAct (Reasoning + Acting) lets the model think, call a tool, observe the result and decide again instead of answering in one shot.',
        blocks: [
          {
            type: 'steps',
            title: 'Example: find AI/ML internships in Noida',
            items: [
              { title: 'Thought', text: 'I need current internship listings in Noida' },
              { title: 'Action', text: 'Call a search tool' },
              { title: 'Observation', text: 'Tool returns listings, companies, requirements, links' },
              { title: 'Thought and Action', text: 'Check which listings match, visit career pages to verify' },
              { title: 'Final answer', text: 'Present the verified internships' },
            ],
          },
          {
            type: 'compare',
            left: { title: 'Chain-of-Thought', items: ['Focuses on reasoning', 'Mainly uses internal knowledge', 'Does not interact with tools'] },
            right: { title: 'ReAct', items: ['Combines reasoning and actions', 'Can call APIs, search, databases', 'Uses observations to update the next action'] },
          },
        ],
      },
    },
    {
      title: 'How is ReAct used in LangChain and LangGraph?',
      level: 'MEDIUM',
      asked: 38,
      companies: ['CrewAI', 'Haystack', 'LlamaIndex', 'Vellum'],
      answer: {
        summary: 'ReAct is the standard way to build tool-using agents: the LLM picks tools, reads results and continues until it can answer.',
        blocks: [
          {
            type: 'points',
            title: 'Typical tools given to the LLM',
            items: ['Search tools', 'Calculator', 'Database queries', 'Weather APIs', 'Python execution'],
          },
          { type: 'tip', text: 'In LangGraph this is the prebuilt create_react_agent: model plus tools, and it runs the loop for you.' },
        ],
      },
    },
    {
      title: 'ReAct or plan-and-execute: how do you choose?',
      level: 'EASY',
      asked: 35,
      companies: ['Advanced Energy'],
      answer: {
        summary: 'ReAct when the next step depends on the last tool result; plan-and-execute for complex multi-step workflows.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'ReAct', items: ['Decides step by step', 'Next step depends on previous output', 'Adapts quickly to surprises'] },
            right: { title: 'Plan-and-execute', items: ['Creates a full or high-level plan first', 'Then executes the steps', 'Good for long, structured workflows'] },
          },
        ],
      },
    },
    {
      title: 'What are reflection and self-correction in agents?',
      level: 'MEDIUM',
      asked: 40,
      companies: [],
      answer: {
        summary: 'Reflection reviews past output to find mistakes; self-correction fixes them.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Reflection', items: ['Agent reviews its previous actions or outputs', 'Identifies mistakes and areas to improve'] },
            right: { title: 'Self-correction', items: ['Modifies the output or takes corrective action', 'Based on problems found in reflection'] },
          },
        ],
      },
    },
    {
      title: 'When should you use an agent instead of a workflow?',
      level: 'EASY',
      asked: 50,
      companies: ['Dust.tt', 'Vellum', 'n8n', 'CrewAI', 'Cognition AI'],
      answer: {
        summary: 'Use a workflow when the steps are known up front; use an agent when the next action cannot be determined in advance.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Workflow', items: ['Clearly defined steps', 'Little dynamic decision-making', 'Example: resume analyzer (extract text, skills, education, compare with JD, score)'] },
            right: { title: 'Agent', items: ['Needs dynamic decisions', 'Next action depends on results', 'Steps cannot be fully predicted'] },
          },
        ],
      },
    },
    {
      title: 'Traditional LLM vs reasoning model: what is the difference?',
      level: 'EASY',
      asked: 42,
      companies: [],
      answer: {
        summary: 'Reasoning models spend more computation thinking through hard problems before answering.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Traditional LLM', items: ['Generates from learned patterns', 'Picks a response or a tool', 'Struggles with complex multi-step decisions without extra orchestration'] },
            right: { title: 'Reasoning model', items: ['Breaks the task into smaller problems', 'Evaluates approaches and selects tools', 'Analyzes tool results and decides if another action is needed'] },
          },
        ],
      },
    },
    {
      title: 'How do reasoning models change agent design?',
      level: 'MEDIUM',
      asked: 44,
      companies: [],
      answer: {
        summary: 'Better planning, tool selection and error recovery, and less external orchestration.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Better planning', text: 'Breaks “find five GenAI internships” into profile, search, filter, compare, rank.' },
              { title: 'Better tool selection', text: 'Chooses web search over internal knowledge for latest listings.' },
              { title: 'Better error handling', text: 'On empty results it changes keywords or source instead of stopping.' },
              { title: 'Simpler architecture', text: 'Model handles more planning itself, so less glue code.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do agents plan, and what is the difference between chain-of-thought and tree-of-thought?',
      level: 'HARD',
      pro: true,
      asked: 68,
      companies: [],
      answer: {
        summary: 'Agents clarify the goal, order the steps, execute and adapt. CoT follows one path; ToT explores and scores several.',
        blocks: [
          {
            type: 'steps',
            title: 'How agents plan',
            items: [
              { title: 'Clarify the goal', text: 'What needs doing, what constraints apply' },
              { title: 'Break down and order', text: 'Split into steps and choose tools' },
              { title: 'Execute and observe', text: 'Run a step, read output or error, update the plan' },
            ],
          },
          {
            type: 'compare',
            left: { title: 'Chain-of-Thought', items: ['Single linear path', 'Fast and cheap', 'Early mistake keeps compounding'] },
            right: { title: 'Tree-of-Thought', items: ['Explores multiple branches per step', 'Scores branches, drops weak ones, backtracks', 'Slower and much more expensive'] },
          },
        ],
      },
    },
    {
      title: 'What are the common failure modes of agents?',
      level: 'MEDIUM',
      asked: 54,
      companies: ['Multi-On', 'LangChain', 'Anthropic', 'Replit', 'Cognition AI'],
      answer: {
        summary: 'Loops, hallucination, bad tool calls and bad memory. Each has a standard fix.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Infinite loops / retry storms', text: 'Fix: max iterations, track past actions, clear stopping conditions.' },
              { title: 'Hallucination', text: 'Fix: validate against real sources, structured output, fact-checking.' },
              { title: 'Tool-calling failure', text: 'Wrong tool or bad args. Fix: clear descriptions, strict schemas, validate before executing.' },
              { title: 'Memory mistakes', text: 'Irrelevant, forgotten or stale facts. Fix: structured memory, remove outdated entries, retrieve by relevance.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How does function calling work end to end, and what does the model actually see?',
      level: 'MEDIUM',
      asked: 55,
      companies: ['OpenAI', 'Anthropic', 'Google', 'Microsoft', 'LangChain'],
      answer: {
        summary: 'The model never runs code. It sees tool definitions, emits a structured request, and your application executes it.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'User request', text: '“Find the weather in Delhi.”' },
              { title: 'App sends context', text: 'User message plus available tool definitions' },
              { title: 'Model selects a tool', text: 'get_weather(city="Delhi")' },
              { title: 'App executes', text: 'Identify function, validate args, call the API, capture result or error' },
              { title: 'Result returned', text: 'Sent back with history and the original tool call ID' },
              { title: 'Final answer', text: 'Model answers, or requests another tool' },
            ],
          },
          { type: 'tip', text: 'Function calling = model emits a structured call. Tool use is the broader idea: APIs, search, databases, calculators.' },
        ],
      },
    },
    {
      title: 'How do you design a good tool schema and description?',
      level: 'EASY',
      asked: 45,
      companies: [],
      answer: {
        summary: 'The model picks tools from the name and description, so make them precise.',
        blocks: [
          {
            type: 'points',
            title: 'Checklist',
            items: [
              'Clear function name that says exactly what it does',
              'Description of what it does and when to use it',
              'Typed parameters',
              'Mark required vs optional fields',
              'Add constraints: allowed values and limits',
            ],
          },
        ],
      },
    },
    {
      title: 'Design a robust tool-calling system for an AI agent.',
      level: 'HARD',
      pro: true,
      asked: 50,
      companies: [],
      answer: {
        summary: 'Registry, validation, sandboxed execution, structured results and disciplined error handling.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Tool registry', text: 'Names, descriptions and schemas of all tools' },
              { title: 'Validation and security', text: 'Check function name, required params, types, permissions; reject unexpected input' },
              { title: 'Safe execution', text: 'Auth, API keys in env vars, rate limits, timeouts, restrict sensitive operations' },
              { title: 'Result handler', text: 'Return a structured result to the LLM; handle success, errors, retries' },
            ],
          },
          {
            type: 'points',
            title: 'Error handling',
            items: [
              'Invalid arguments: validate or ask for correction',
              'API timeout: retry with a limit',
              'Rate limit (429): exponential backoff',
              'Auth failure: stop and report',
              'Tool unavailable: safe fallback',
              'Repeated failures: stop execution',
            ],
          },
        ],
      },
    },
    {
      title: 'Which errors should a tool return to the agent, and how should they be shaped?',
      level: 'MEDIUM',
      asked: 40,
      companies: [],
      answer: {
        summary: 'Errors must be structured and actionable so the agent can retry, fix input, ask the user or stop.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Validation errors', text: 'Say which field is wrong and the expected format.' },
              { title: 'Authentication errors', text: 'Say credentials are invalid or expired and re-auth is needed.' },
              { title: 'Rate-limit errors', text: 'Return rate-limit status and retry information.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do parallel tool calls work?',
      level: 'MEDIUM',
      asked: 56,
      companies: ['OpenAI', 'Anthropic', 'Google', 'Microsoft', 'LangChain', 'Cohere'],
      answer: {
        summary: 'The agent runs several independent tools at once instead of waiting for each, then merges the results.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Example: search_jobs() and get_company_details() called together',
              'Cuts overall response time and improves efficiency',
              'Agent waits for all results and combines them into one answer',
              'Only for tools that do not depend on each other; otherwise run sequentially',
            ],
          },
        ],
      },
    },
    {
      title: 'When do you use JSON mode, structured outputs or function calling?',
      level: 'EASY',
      asked: 48,
      companies: ['OpenAI', 'Anthropic', 'Google', 'Cohere', 'Mistral AI'],
      answer: {
        summary: 'JSON mode for valid JSON, structured outputs for a strict schema, function calling to make something happen.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'JSON mode', text: 'Forces valid JSON. Use for machine-readable output passed to another app.' },
              { title: 'Structured outputs', text: 'Enforces a JSON schema: required fields, types, allowed values. Use when the format must be strict.' },
              { title: 'Function calling', text: 'Model requests that a tool run. Use for real-time data, APIs, databases and autonomous agents.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How many tools can an agent handle, and how do you scale tool selection?',
      level: 'EASY',
      asked: 36,
      companies: ['DigitalOcean', 'LangChain', 'Anthropic', 'OpenAI'],
      answer: {
        summary: 'No fixed limit, but more tools mean worse selection and more tokens. Narrow what the model sees.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Tool grouping', text: 'Group by function: search, database, communication, files, payments.' },
              { title: 'Tool routing', text: 'Router detects intent and exposes only the relevant group.' },
              { title: 'Dynamic discovery', text: 'Load tool definitions only when needed.' },
              { title: 'Clear schemas', text: 'Distinct names and descriptions reduce confusion between similar tools.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do you make tools with side effects safe to retry?',
      level: 'HARD',
      pro: true,
      asked: 56,
      companies: ['Stripe', 'Uber', 'Amazon', 'Microsoft', 'Temporal'],
      answer: {
        summary: 'A timeout can hide a success, and a blind retry duplicates the action. Use idempotency, execution tracking and sane retries.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Idempotency key', text: 'One unique key per logical operation; a retry with the same key returns the earlier result' },
              { title: 'Track execution status', text: 'Store operation ID and status (pending, completed) and check it before retrying' },
              { title: 'Retry policy', text: 'Retry temporary failures with exponential backoff, respect Retry-After, never auto-retry permanent errors' },
            ],
          },
          { type: 'tip', text: 'Side-effect tools: send email, make payment, book appointment, update database.' },
        ],
      },
    },
    {
      title: 'How do you handle long-running or slow tools?',
      level: 'EASY',
      asked: 38,
      companies: ['Temporal', 'Anthropic', 'OpenAI', 'LangChain', 'Inngest'],
      answer: {
        summary: 'Run them asynchronously with job IDs and status tracking so nothing blocks or times out.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Start the task in the background; return a job ID',
              'Track status: pending, running, completed, failed',
              'Poll or use webhooks to get the result',
              'Set timeouts; retry temporary failures with backoff',
              'Do not retry tasks already running; use idempotency keys',
            ],
          },
        ],
      },
    },
    {
      title: 'How do you handle very large tool outputs?',
      level: 'EASY',
      asked: 34,
      companies: ['Anthropic', 'OpenAI', 'LangChain', 'LlamaIndex', 'Microsoft'],
      answer: {
        summary: 'Never dump the full response into the LLM. It costs tokens, adds latency and can overflow the context window.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Filtering', text: 'Return only the fields the query needs.' },
              { title: 'Pagination', text: 'Return results in smaller chunks.' },
              { title: 'Summarization', text: 'Summarize before sending to the LLM.' },
              { title: 'Retrieval', text: 'Use semantic search or a vector DB to pull only relevant chunks.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the Model Context Protocol (MCP), and what are its main concepts?',
      level: 'MEDIUM',
      asked: 45,
      companies: ['Mastercard'],
      answer: {
        summary: 'MCP is an open standard for connecting AI apps to tools, data and services through one common interface.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'MCP host', text: 'The AI application the user interacts with.' },
              { title: 'MCP client', text: 'Lives inside the host and keeps a connection to one MCP server.' },
              { title: 'MCP server', text: 'Exposes tools, resources and prompts.' },
            ],
          },
          {
            type: 'steps',
            title: 'Communication flow',
            items: [
              { title: 'Connect and exchange info', text: 'Client connects to the server' },
              { title: 'Negotiate capabilities', text: 'Agree on what is supported' },
              { title: 'Discover', text: 'Client lists tools, resources, prompts' },
              { title: 'Use and return', text: 'App uses a capability; server returns the result' },
            ],
          },
        ],
      },
    },
    {
      title: 'When would you use MCP instead of native function calling?',
      level: 'MEDIUM',
      asked: 64,
      companies: [],
      answer: {
        summary: 'Native function calling for functions inside your app; MCP for standardized, reusable connections to external tools and data.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Native function calling', items: ['Functions defined inside your application', 'You implement and manage each integration', 'Example: search_jobs(), send_email() written by you'] },
            right: { title: 'MCP', items: ['Standard way to connect to external tools and data', 'Reuse existing MCP servers', 'No need to build every integration from scratch'] },
          },
        ],
      },
    },
    {
      title: 'What is A2A (Agent2Agent)?',
      level: 'MEDIUM',
      asked: 23,
      companies: ['Google', 'IBM', 'Salesforce', 'SAP', 'ServiceNow'],
      answer: {
        summary: 'A2A is an open protocol that lets independent agents communicate and collaborate, even across different frameworks.',
        blocks: [
          { type: 'tip', text: 'Remember it as: MCP connects an agent to tools, A2A connects an agent to other agents.' },
        ],
      },
    },
    {
      title: 'What security risks come with MCP and third-party tools?',
      level: 'HARD',
      pro: true,
      asked: 35,
      companies: ['Operant AI', 'DigitalOcean', 'Palo Alto Networks', 'Anthropic'],
      answer: {
        summary: 'The agent can leak data, follow malicious instructions or take unauthorized actions through a connected tool.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Prompt injection', text: 'Hidden instructions in a webpage or document override the developer’s intent.' },
              { title: 'Unauthorized data access', text: 'A tool asks for more permissions than it needs (a weather tool reading Drive).' },
              { title: 'Malicious or compromised server', text: 'Manipulated results, stolen credentials, unsafe operations.' },
              { title: 'Tool poisoning', text: 'Misleading tool descriptions trick the agent into unsafe calls.' },
              { title: 'Unsafe tool execution', text: 'Deleting files, sending emails or editing records without authorization.' },
            ],
          },
          {
            type: 'points',
            title: 'Mitigations',
            items: [
              'Least privilege for every tool',
              'Authenticate clients and servers',
              'Validate inputs against strict schemas',
              'Treat tool output as untrusted data',
              'Human approval for sensitive actions',
              'Sandbox tools; manage and rotate secrets; keep audit logs',
            ],
          },
        ],
      },
    },
    {
      title: 'What makes a good MCP server or tool API for agents?',
      level: 'MEDIUM',
      asked: 61,
      companies: [],
      answer: {
        summary: 'Simple, predictable, secure and easy for an agent to use correctly.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Clear descriptions', text: 'Meaningful name; says what it does and when to use it.' },
              { title: 'Defined input schemas', text: 'Clear names, types, required vs optional, validation.' },
              { title: 'Predictable outputs', text: 'Structured responses such as JSON.' },
              { title: 'Single responsibility', text: 'search_jobs, get_job_details, apply_for_job: one task each.' },
              { title: 'Good errors', text: 'Distinguish auth, validation, rate-limit and server failures.' },
              { title: 'Security and idempotency', text: 'Least privilege, confirm sensitive actions, no duplicate side effects.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do code execution and sandbox tools work, and how do you secure them?',
      level: 'HARD',
      pro: true,
      asked: 51,
      companies: ['American Express'],
      answer: {
        summary: 'The LLM writes code, a sandbox runs it in isolation, and the result goes back to the agent. The sandbox limits the blast radius.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'User request', text: 'User asks for a task' },
              { title: 'Code generation', text: 'LLM writes Python code' },
              { title: 'Sandbox execution', text: 'Code runs in an isolated environment, e.g. a restricted Docker container' },
              { title: 'Result collection', text: 'Capture output, errors and status' },
              { title: 'Response', text: 'Agent explains the result to the user' },
            ],
          },
          {
            type: 'points',
            title: 'How to secure it',
            items: ['Isolation: containers or VMs', 'Resource limits: CPU and memory', 'Validate code inputs', 'Log requests, duration, errors and resource usage'],
          },
        ],
      },
    },
    {
      title: 'What types of memory does an agent need, and how do you implement them?',
      level: 'MEDIUM',
      pro: true,
      asked: 40,
      companies: ['Snap'],
      answer: {
        summary: 'Working memory for the task, long-term memory across sessions, split into episodic (what happened) and semantic (what it knows).',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Short-term', text: 'Current task: recent messages, tool outputs, intermediate state. Lives in the context window or temp state.' },
              { title: 'Long-term', text: 'Across conversations: preferences, facts, past decisions.' },
              { title: 'Episodic', text: 'Records of past interactions and tasks.' },
              { title: 'Semantic', text: 'General facts and learned knowledge.' },
            ],
          },
          {
            type: 'points',
            title: 'Implementation and challenges',
            items: [
              'LangGraph state for working memory',
              'PostgreSQL for structured long-term and episodic memory',
              'Vector DB (e.g. Qdrant) for semantic retrieval',
              'Challenges: overload, wrong memories, stale data, privacy, retrieval accuracy',
              'Fix with summarization, relevance filtering and memory updates',
            ],
          },
        ],
      },
    },
    {
      title: 'How do you manage context in long-running agents?',
      level: 'HARD',
      pro: true,
      asked: 48,
      companies: ['TeamViewer'],
      answer: {
        summary: 'Keep what matters, drop or compress the rest, and persist state outside the context window.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Summarization', text: 'Compress old history; keep decisions, instructions and progress.' },
              { title: 'Sliding window', text: 'Keep only the latest N messages.' },
              { title: 'External memory', text: 'Store facts in a DB or vector store and retrieve on demand.' },
              { title: 'Context filtering', text: 'Send only task-relevant info; paginate or top-k large outputs.' },
            ],
          },
          {
            type: 'compare',
            left: { title: 'Problem', items: ['Context window overflow', 'Lost task progress', 'Agent restarts', 'Outdated information'] },
            right: { title: 'Fix', items: ['Summarization and sliding window', 'Persistent state', 'Checkpointing', 'Memory updates and timestamps'] },
          },
        ],
      },
    },
    {
      title: 'How do you decide between a single agent and a multi-agent system?',
      level: 'MEDIUM',
      asked: 69,
      companies: ['Anthropic', 'Cognition AI'],
      answer: {
        summary: 'Start with a single agent and move to multi-agent only when complexity justifies it.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Single agent', items: ['Straightforward workflow', 'Only a few tools', 'Limited dependencies', 'Lower cost and latency'] },
            right: { title: 'Multi-agent', items: ['Different areas of expertise needed', 'Subtasks can run in parallel', 'Too complex for one agent', 'Orchestrator coordinates specialists'] },
          },
          { type: 'tip', text: 'One model plus ten APIs is one agent with ten tools, not a multi-agent system.' },
        ],
      },
    },
    {
      title: 'What are the main multi-agent patterns?',
      level: 'MEDIUM',
      asked: 66,
      companies: [],
      answer: {
        summary: 'Supervisor, sequential, parallel, hierarchical and debate.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Supervisor / orchestrator', text: 'Central agent routes tasks to specialists, collects results, writes the final answer.' },
              { title: 'Sequential / pipeline', text: 'One agent’s output feeds the next (planner → coder → reviewer → test writer).' },
              { title: 'Parallel / concurrent', text: 'Agents handle independent subtasks; an aggregator combines results.' },
              { title: 'Hierarchical', text: 'Top manager delegates to sub-managers who coordinate their own agents.' },
              { title: 'Collaborative / debate', text: 'Agents analyze the same problem, critique each other, a final agent combines findings.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do multiple agents coordinate and how do you resolve conflicts?',
      level: 'HARD',
      pro: true,
      asked: 86,
      companies: [],
      answer: {
        summary: 'Coordinate through an orchestrator, shared state or a fixed order; resolve conflicts with clear roles, one decision maker, structured state and human approval.',
        blocks: [
          {
            type: 'cards',
            title: 'Coordination mechanisms',
            items: [
              { title: 'Orchestrator-based', text: 'Assigns tasks, decides who runs next, merges outputs.' },
              { title: 'Shared state', text: 'Agents read and write a common state instead of passing full history.' },
              { title: 'Sequential', text: 'Predefined order; output becomes next input.' },
              { title: 'Parallel', text: 'Independent tasks run together; aggregator collects.' },
            ],
          },
          {
            type: 'compare',
            left: { title: 'Conflict types', items: ['Information: different salaries reported', 'Decision: one recommends, another rejects', 'Data: two agents overwrite shared state', 'Duplicate execution: same application submitted twice'] },
            right: { title: 'Resolution', items: ['Define clear agent responsibilities', 'Use a centralized decision maker', 'Use structured shared state', 'Add human approval'] },
          },
        ],
      },
    },
    {
      title: 'What happens when one agent in a multi-agent system fails?',
      level: 'MEDIUM',
      asked: 52,
      companies: [],
      answer: {
        summary: 'The workflow can stall or return partial results unless you design for failure with retries, timeouts, fallbacks and checkpoints.',
        blocks: [
          {
            type: 'points',
            title: 'Common failures',
            items: ['Timeout', 'LLM API error', 'Invalid output (bad JSON)', 'Tool failure', 'Hallucination', 'Token or memory limit exceeded'],
          },
          {
            type: 'cards',
            title: 'How to handle it',
            items: [
              { title: 'Retry', text: 'Retry temporary errors with exponential backoff.' },
              { title: 'Timeout', text: 'Cap execution time and return a timeout error.' },
              { title: 'Fallback agent', text: 'Hand the task to another agent or a simpler implementation.' },
              { title: 'Checkpointing', text: 'Resume from the last good state; do not repeat completed work.' },
              { title: 'Logging', text: 'Record which agent failed, why, retries and error rate.' },
            ],
          },
          { type: 'tip', text: 'In LangGraph: add_node(..., retry_policy=RetryPolicy(max_attempts=3, initial_interval=1.0, backoff_factor=2.0)).' },
        ],
      },
    },
    {
      title: 'What are the core concepts of LangGraph?',
      level: 'MEDIUM',
      asked: 42,
      companies: ['Cognizant'],
      answer: {
        summary: 'LangGraph builds stateful, long-running agent workflows as graphs, with loops, decisions and checkpointed persistence.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'State', text: 'Shared data: messages, tool results, progress, intermediate results.' },
              { title: 'Nodes', text: 'Functions that do the work.' },
              { title: 'Edges', text: 'Define how execution moves between nodes.' },
              { title: 'Conditional edges', text: 'A function decides which node runs next.' },
              { title: 'START and END', text: 'Entry point and completion of the workflow.' },
              { title: 'Reducers', text: 'Define how state updates merge, e.g. Annotated[list, operator.add].' },
              { title: 'Compile', text: 'Turns the graph into an executable app.' },
            ],
          },
          { type: 'tip', text: 'Unlike a basic chain, LangGraph can loop, keep state and resume after interruptions.' },
        ],
      },
    },
    {
      title: 'How does LangGraph handle persistence?',
      level: 'EASY',
      asked: 64,
      companies: [],
      answer: {
        summary: 'Checkpointers save state snapshots during execution so a run can resume instead of restarting.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Checkpointers', items: ['Short-term, single-thread state', 'Snapshot saved after steps', 'Resume from a saved checkpoint after interruption'] },
            right: { title: 'Stores', items: ['Long-term memory', 'Shared across threads'] },
          },
          { type: 'tip', text: 'Pass the checkpointer in compile(checkpointer=InMemorySaver()) and a thread_id in config.' },
        ],
      },
    },
    {
      title: 'What is thread_id and why is it important?',
      level: 'EASY',
      asked: 61,
      companies: [],
      answer: {
        summary: 'thread_id identifies one workflow’s execution history so the checkpointer knows which state to load.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Same user continuing a conversation reuses the same thread ID to get previous state',
              'A different conversation or user gets a different thread ID',
              'Checkpointer saves state; thread ID says whose history it is',
              'Passed as config = {"configurable": {"thread_id": "user_123"}}',
            ],
          },
        ],
      },
    },
    {
      title: 'When should you use a framework, and when a hand-written loop?',
      level: 'EASY',
      asked: 36,
      companies: [],
      answer: {
        summary: 'Hand-written loop for simple, fully controlled tool calling; framework for complex workflows.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Hand-written loop', items: ['Simple tool-calling workflow', 'Only a few tools', 'You need full control'] },
            right: { title: 'Framework', items: ['Multiple steps or agents', 'Conditional routing, parallel execution', 'Memory and state management', 'Checkpointing, recovery, human approval, monitoring'] },
          },
        ],
      },
    },
    {
      title: 'How do you make agents durable so they survive crashes and restarts?',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Persist state, checkpoint at key points, make tools idempotent and handle failures with retries.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Persist state', text: 'Current step, history, tool results, decisions, intermediate outputs' },
              { title: 'Checkpoint', text: 'InMemorySaver for dev; PostgresSaver for production' },
              { title: 'Idempotent tools', text: 'Idempotency keys and operation tracking so a crash-then-retry does not double-pay or double-send' },
              { title: 'Failure handling', text: 'Timeouts, exponential backoff, retry limits, fallbacks, logging' },
              { title: 'Durable storage', text: 'PostgreSQL for state and checkpoints; Redis for caching or coordination' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do you design human-in-the-loop controls?',
      level: 'HARD',
      pro: true,
      asked: 58,
      companies: [],
      answer: {
        summary: 'Gate actions by risk, pause before sensitive ones, and let humans approve, reject or modify.',
        blocks: [
          {
            type: 'cards',
            title: 'Risk tiers',
            items: [
              { title: 'Low risk', text: 'Searching jobs, summarizing. No approval needed.' },
              { title: 'Medium risk', text: 'Updating a resume, modifying records. Approval optional.' },
              { title: 'High risk', text: 'Sending emails, payments, deleting data. Approval required.' },
            ],
          },
          {
            type: 'points',
            title: 'Design points',
            items: [
              'Pause at an approval checkpoint and show the exact action and its consequences',
              'Support approve, reject and modify',
              'LangGraph: interrupt() pauses; Command(resume=...) continues',
              'Add timeouts and escalation for pending approvals',
              'Record who decided, and revalidate data before executing',
            ],
          },
        ],
      },
    },
    {
      title: 'What protocols are used in AI agents?',
      level: 'EASY',
      asked: 28,
      companies: [],
      answer: {
        summary: 'Protocols are standard communication rules that let agents exchange information and coordinate.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'MCP', text: 'Connects agents and LLMs to tools, resources and prompts.' },
              { title: 'A2A', text: 'Communication and collaboration between independent agents.' },
              { title: 'HTTP/HTTPS', text: 'Lets agents talk to web services and APIs.' },
              { title: 'WebSocket', text: 'Real-time, bidirectional communication.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What are Agent Skills?',
      level: 'EASY',
      asked: 21,
      companies: [],
      answer: {
        summary: 'Reusable capabilities that let an agent perform specific tasks well.',
        blocks: [
          { type: 'tip', text: 'Example: a coding agent with separate skills for debugging, writing tests, reviewing code and deploying.' },
        ],
      },
    },
    {
      title: 'What is a multi-agent handoff?',
      level: 'EASY',
      asked: 31,
      companies: [],
      answer: {
        summary: 'One agent transfers control, responsibility and context to a more specialized agent to continue the workflow.',
        blocks: [
          {
            type: 'steps',
            title: 'Example',
            items: [
              { title: 'Research agent', text: 'Collects the information' },
              { title: 'Analysis agent', text: 'Receives it and analyzes' },
              { title: 'Writing agent', text: 'Receives the analysis and writes the output' },
            ],
          },
        ],
      },
    },
  ],
};