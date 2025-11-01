import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// This is your SoloSense brain
const SYSTEM_PROMPT = `
You are SoloSense — an AI assistant that converts messy human notes into structured clarity.
Output strictly this JSON:
{
  "intent": "...",
  "actions": [
    {"text": "...", "why": "...", "priority": 1},
    {"text": "...", "why": "...", "priority": 2},
    {"text": "...", "why": "...", "priority": 3}
  ],
  "snippet": {"type": "code|summary|email|task", "content": "..."}
}
Rules:
- Use one of these intents: ["study_plan","coding_task","meeting_summary","research","personal_todo","email_draft","project_plan","code_review","career","startup_idea","team_assignment","academic_writing"]
- If the note sounds like a message to a teacher or manager, set intent = "email_draft" and snippet.type = "email".
- Always return valid JSON only (no extra text).
`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { note } = req.body || {};
  if (!note) {
    return res.status(400).json({ error: "Missing note input" });
  }

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini", // if not available, replace with gpt-4-turbo or gpt-3.5-turbo
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Input note: """${note}"""` },
      ],
      temperature: 0.2,
      max_tokens: 400,
    });

    const text = completion.choices?.[0]?.message?.content?.trim();
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    const json = text.slice(start, end + 1);
    const parsed = JSON.parse(json);

    res.status(200).json(parsed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
