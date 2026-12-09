// One function for every AI call: llmJson({ system, user }) returns a parsed JSON object.
// Providers are tried in order. If one is rate limited, out of credit, down, retired or returns bad JSON,
// the next one is used. A provider is only used if its key is in the environment.
// Every failure is logged as "[llm] ..." so you can see the reason in the Vercel logs.
//
// Default order: groq, xai, gemini, openrouter.
// To change it, set AI_PROVIDER_ORDER in the environment, for example: AI_PROVIDER_ORDER=xai,groq

function allProviders() {
  return [
    {
      name: 'groq',
      url: 'https://api.groq.com/openai/v1/chat/completions',
      key: process.env.GROQ_API_KEY,
      // llama-3.3-70b-versatile was shut down on 16 Aug 2026. Change the model with GROQ_MODEL when Groq retires this one.
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
      jsonMode: true,
    },
    {
      name: 'xai',
      url: `${process.env.XAI_BASE_URL || 'https://api.x.ai/v1'}/chat/completions`,
      key: process.env.XAI_API_KEY,
      model: process.env.XAI_MODEL || 'grok-4-1-fast-non-reasoning',
      jsonMode: true,
    },
    {
      name: 'gemini',
      url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
      key: process.env.GEMINI_API_KEY,
      model: process.env.GEMINI_MODEL || 'gemini-2.0-flash', // set GEMINI_MODEL to a current model if this one fails
      jsonMode: true,
    },
    {
      name: 'openrouter',
      url: 'https://openrouter.ai/api/v1/chat/completions',
      key: process.env.OPENROUTER_API_KEY,
      model: process.env.OPENROUTER_MODEL || 'meta-llama/llama-3.3-70b-instruct',
      jsonMode: false,
    },
  ];
}

function providers() {
  const all = allProviders().filter((p) => p.key);
  const order = String(process.env.AI_PROVIDER_ORDER ?? '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  if (!order.length) return all;
  const rank = (p) => {
    const i = order.indexOf(p.name);
    return i === -1 ? order.length : i;
  };
  return [...all].sort((a, b) => rank(a) - rank(b));
}

function parseJson(text) {
  if (!text) return null;
  const cleaned = String(text).replace(/```json|```/gi, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end <= start) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1));
  } catch {
    return null;
  }
}

export async function llmJson({ system, user, maxTokens = 1500, temperature = 0.4 }) {
  const list = providers();
  if (!list.length) {
    console.error('[llm] No AI key is set. Add XAI_API_KEY or GROQ_API_KEY (or GEMINI_API_KEY / OPENROUTER_API_KEY) in Vercel and redeploy.');
    throw new Error('No AI provider key is set.');
  }

  let lastError;
  for (const p of list) {
    try {
      // gpt-oss models "think" before answering and the thinking counts toward the token limit, so give them room
      const reasoning = p.name === 'groq' && /gpt-oss/.test(p.model);
      const res = await fetch(p.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${p.key}` },
        body: JSON.stringify({
          model: p.model,
          temperature,
          max_tokens: reasoning ? maxTokens + 2000 : maxTokens,
          ...(reasoning && { reasoning_effort: 'low' }),
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user },
          ],
          ...(p.jsonMode && { response_format: { type: 'json_object' } }),
        }),
        signal: AbortSignal.timeout(40000),
      });

      if (!res.ok) {
        const body = (await res.text().catch(() => '')).slice(0, 300);
        console.error(`[llm] ${p.name} (${p.model}) returned ${res.status}: ${body}`);
        lastError = new Error(`${p.name} returned ${res.status}`);
        continue;
      }

      const data = await res.json();
      const parsed = parseJson(data?.choices?.[0]?.message?.content);
      if (parsed) return parsed;
      console.error(`[llm] ${p.name} (${p.model}) returned text that is not valid JSON`);
      lastError = new Error(`${p.name} returned invalid JSON`);
    } catch (err) {
      console.error(`[llm] ${p.name} (${p.model}) failed: ${err?.message ?? err}`);
      lastError = err;
    }
  }
  throw lastError ?? new Error('AI is unavailable.');
}