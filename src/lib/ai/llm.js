// One function for every AI call: llmJson({ system, user }) returns a parsed JSON object.
// The only provider is xAI Grok. The key is read from the environment (XAI_API_KEY), never written in code.
// Every failure is logged as "[llm] ..." so you can see the reason in the Vercel logs.

const URL = `${process.env.XAI_BASE_URL || 'https://api.x.ai/v1'}/chat/completions`;
const MODEL = process.env.XAI_MODEL || 'grok-4-1-fast-non-reasoning';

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
  const key = process.env.XAI_API_KEY;
  if (!key) {
    console.error('[llm] XAI_API_KEY is not set. Add it in Vercel (Settings, Environment Variables) and redeploy.');
    throw new Error('XAI_API_KEY is not set.');
  }

  // One retry for short hiccups (timeouts, 429, 5xx). Other errors, such as a wrong key or model, fail at once.
  let lastError;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const res = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: MODEL,
          temperature,
          max_tokens: maxTokens,
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user },
          ],
          response_format: { type: 'json_object' },
        }),
        signal: AbortSignal.timeout(40000),
      });

      if (!res.ok) {
        const body = (await res.text().catch(() => '')).slice(0, 300);
        console.error(`[llm] xai (${MODEL}) returned ${res.status}: ${body}`);
        lastError = new Error(`xai returned ${res.status}`);
        if (res.status === 429 || res.status >= 500) {
          await new Promise((r) => setTimeout(r, 800));
          continue;
        }
        throw lastError;
      }

      const data = await res.json();
      const parsed = parseJson(data?.choices?.[0]?.message?.content);
      if (parsed) return parsed;
      console.error(`[llm] xai (${MODEL}) returned text that is not valid JSON`);
      lastError = new Error('xai returned invalid JSON');
    } catch (err) {
      if (err === lastError) throw err; // already logged above
      console.error(`[llm] xai (${MODEL}) failed: ${err?.message ?? err}`);
      lastError = err;
    }
  }
  throw lastError ?? new Error('AI is unavailable.');
}