// One function for every AI call: llmJson({ system, user }) returns a parsed JSON object.
// Providers are tried in order (Groq first). If one is rate limited, down or returns bad JSON, the next one is used.
// A provider is only used if its key is in the environment.

function providers() {
  return [
    {
      name: 'groq',
      url: 'https://api.groq.com/openai/v1/chat/completions',
      key: process.env.GROQ_API_KEY,
      model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      jsonMode: true,
    },
    {
      name: 'gemini',
      url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
      key: process.env.GEMINI_API_KEY,
      model: process.env.GEMINI_MODEL || 'gemini-2.0-flash',
      jsonMode: true,
    },
    {
      name: 'openrouter',
      url: 'https://openrouter.ai/api/v1/chat/completions',
      key: process.env.OPENROUTER_API_KEY,
      model: process.env.OPENROUTER_MODEL || 'meta-llama/llama-3.3-70b-instruct',
      jsonMode: false,
    },
  ].filter((p) => p.key);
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
  if (!list.length) throw new Error('No AI provider key is set (GROQ_API_KEY).');

  let lastError;
  for (const p of list) {
    try {
      const res = await fetch(p.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${p.key}` },
        body: JSON.stringify({
          model: p.model,
          temperature,
          max_tokens: maxTokens,
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user },
          ],
          ...(p.jsonMode && { response_format: { type: 'json_object' } }),
        }),
        signal: AbortSignal.timeout(40000),
      });
      if (!res.ok) {
        lastError = new Error(`${p.name} returned ${res.status}`);
        continue;
      }
      const data = await res.json();
      const parsed = parseJson(data?.choices?.[0]?.message?.content);
      if (parsed) return parsed;
      lastError = new Error(`${p.name} returned invalid JSON`);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError ?? new Error('AI is unavailable.');
}