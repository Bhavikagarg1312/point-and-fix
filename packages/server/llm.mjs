const MODEL = 'openai/gpt-oss-20b'
const URL = 'https://api.groq.com/openai/v1/chat/completions'

export async function askLLM(messages) {
  const key = process.env.GROQ_API_KEY
  if (!key) throw new Error('GROQ_API_KEY missing')

  const res = await fetch(URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0,
      messages,
    }),
  })

  if (!res.ok) throw new Error(`LLM error ${res.status}`)

  const data = await res.json()
  return {
    text: data.choices?.[0]?.message?.content ?? '',
    usage: data.usage ?? null,
    model: MODEL,
  }
}