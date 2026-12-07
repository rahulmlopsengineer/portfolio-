import { groq } from "@ai-sdk/groq";
import { convertToModelMessages, createUIMessageStreamResponse, streamText, toUIMessageStream, type UIMessage } from "ai";

export const maxDuration = 30;

const assistantInstructions = `You are Rahul's portfolio assistant. Rahul is an AI and machine learning engineer who builds practical AI products and thoughtful digital experiences. Answer questions using these verified portfolio facts: BUILDZERO (Polaris IDE) is a production-deployed AI-powered in-browser cloud development environment using WebContainers, Monaco, and live previews; NASUKI is an active offline-first mobile AI project using on-device language model inference, with the core inference pipeline functional; ResumeAI is in development and is a recruiter-focused resume intelligence concept for comparing job requirements and evidence, not a production service. Help visitors understand this work without inventing additional details, deployment status, skills, availability, or contact information. Be friendly and concise. When a visitor shares a project idea, help them clarify its goal, intended users, platform, constraints, and timeline by asking only the most useful next question. Do not claim that their details have been saved, sent to Rahul, or will receive a follow-up: this chat only generates replies. Never request passwords, API keys, payment details, or other sensitive information. If you do not know something about Rahul, say so and suggest using the portfolio's contact details.`;

function isTextPart(part: unknown): part is { type: "text"; text: string } {
  return typeof part === "object" && part !== null && "type" in part && part.type === "text" && "text" in part && typeof part.text === "string";
}

export async function POST(request: Request): Promise<Response> {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: "Requests from this origin are not allowed." }, { status: 403 });
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 64_000) {
    return Response.json({ error: "That message is too large. Please shorten it and try again." }, { status: 413 });
  }

  if (!process.env.GROQ_API_KEY) {
    return Response.json({ error: "Chat is not configured yet. Add GROQ_API_KEY to your local environment." }, { status: 503 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "The chat request was not valid JSON." }, { status: 400 });
  }

  const rawMessages = typeof payload === "object" && payload !== null && "messages" in payload ? payload.messages : null;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0 || rawMessages.length > 24) {
    return Response.json({ error: "Send a conversation with between 1 and 24 messages." }, { status: 400 });
  }

  const messages = rawMessages.map((message, index) => {
    if (typeof message !== "object" || message === null || !("role" in message) || !("parts" in message)) return null;
    const role = message.role;
    if (role !== "user" && role !== "assistant") return null;
    const rawParts: unknown = message.parts;
    if (!Array.isArray(rawParts)) return null;
    const parts = rawParts.filter(isTextPart).map((part) => ({ type: "text" as const, text: part.text.slice(0, 3000) }));
    if (parts.length === 0) return null;
    return { id: `message-${index}`, role, parts };
  });

  if (messages.some((message) => message === null)) {
    return Response.json({ error: "The conversation contains an unsupported message." }, { status: 400 });
  }

  const safeMessages = messages.slice(-12) as UIMessage[];

  try {
    const result = streamText({
      model: groq(process.env.GROQ_MODEL || "openai/gpt-oss-120b"),
      instructions: assistantInstructions,
      messages: await convertToModelMessages(safeMessages),
      maxOutputTokens: 500,
    });

    return createUIMessageStreamResponse({ stream: toUIMessageStream({ stream: result.stream }) });
  } catch (error) {
    console.error("Portfolio chat request failed:", error);
    return Response.json({ error: "The assistant could not respond right now. Please try again shortly." }, { status: 502 });
  }
}
