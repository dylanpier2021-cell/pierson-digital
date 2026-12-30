// The website's chat agent. Answers questions about Pierson Digital from the facts
// in lib/chat/agent.js. It has no tools: it can't send, book, look up or change
// anything. The worst a visitor can do is make it say something.
//
// Vercel settings (Project → Settings → Environment Variables):
//   ANTHROPIC_API_KEY  makes it answer. Without it the chat is only the form to Dylan.
//   CHAT_AGENT         set to "off" to take the whole chat off the site.
//   CHAT_MODEL         optional, to try another model.
import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { SYSTEM, ANSWER_SCHEMA, FALLBACK_REPLY, LIMITS, cleanAnswer } from "@/lib/chat/agent";
import { seal, open, allow, visitorIp, sameSite, cleanPage, chatOff } from "@/lib/chat/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 40;

const MODEL = process.env.CHAT_MODEL || "claude-sonnet-5-6";
const noStore = { headers: { "Cache-Control": "no-store" } };
const json = (body, status = 200) => NextResponse.json(body, { ...noStore, status });

// Tells the page whether to show the chat, and hands it a fresh signed conversation.
export async function GET(request) {
  if (chatOff()) return json({ on: false });
  if (!allow("open:" + visitorIp(request), 60, 10 * 60000)) return json({ on: false });
  return json({ on: true, ai: !!process.env.ANTHROPIC_API_KEY, state: seal({ t: Date.now(), h: [] }) });
}

async function ask(messages) {
  const client = new Anthropic({ timeout: 25000, maxRetries: 1 });
  const res = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 4000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
    output_config: { effort: "low", format: { type: "json_schema", schema: ANSWER_SCHEMA } },
    messages,
  });
  if (res.stop_reason === "refusal") {
    return { reply: "I can't help with that one. I can answer questions about Pierson Digital, or pass you to Dylan.", next: "none", page: "none" };
  }
  if (res.stop_reason !== "end_turn") {
    console.error("[chat] no usable answer:", res.stop_reason);
    return null;
  }
  return cleanAnswer(res.content.filter((b) => b.type === "text").map((b) => b.text).join(""));
}

export async function POST(request) {
  if (chatOff()) return json({ ok: false, error: "off" }, 404);
  if (!sameSite(request)) return json({ ok: false, error: "bad_origin" }, 403);
  let data;
  try { data = await request.json(); } catch (e) { return json({ ok: false, error: "bad_request" }, 400); }

  const state = open(data && data.state);
  if (!state) return json({ ok: false, error: "expired" }, 409);
  const text = typeof data.text === "string" ? data.text.trim().slice(0, LIMITS.maxChars) : "";
  if (!text) return json({ ok: false, error: "empty" }, 400);

  const ip = visitorIp(request);
  const turns = state.h.filter((m) => m.role === "user").length;
  if (turns >= LIMITS.maxTurns) {
    return json({ ok: true, state: data.state, answer: { reply: "We've covered a lot here. For the rest, leave your details below and it goes straight to Dylan.", next: "person", page: "none" } });
  }
  if (!allow("msg:" + ip, 30, 10 * 60000) || !allow("day:" + ip, 120, 24 * 3600000) || !allow("all", 1500, 24 * 3600000)) {
    return json({ ok: true, state: data.state, answer: { reply: "That's a lot of messages in a short time. Leave your details below and it goes straight to Dylan.", next: "person", page: "none" } });
  }

  const h = [...state.h, { role: "user", text, ...(state.sent ? { sent: 1 } : {}) }];
  const page = cleanPage(data.page);
  const note = (m, i) =>
    (i === 0 ? `[The visitor is on the page ${state.p || page}]\n` : "") + (m.sent ? "[The visitor has already sent their details to Dylan with the form]\n" : "");
  const messages = h.map((m, i) => ({
    role: m.role,
    content: m.role === "assistant" ? JSON.stringify(m.a) : note(m, i) + m.text,
  }));

  let answer = null;
  if (process.env.ANTHROPIC_API_KEY) {
    try { answer = await ask(messages); }
    catch (e) {
      if (e instanceof Anthropic.RateLimitError) console.error("[chat] AI limit reached");
      else if (e instanceof Anthropic.AuthenticationError) console.error("[chat] AI key refused");
      else if (e instanceof Anthropic.APIError) console.error("[chat] AI error", e.status, String(e.message).slice(0, 300));
      else console.error("[chat] failed", String(e && e.message).slice(0, 300));
    }
  }
  // The visitor always gets somewhere: no answer means the form to Dylan.
  if (!answer) answer = { reply: FALLBACK_REPLY, next: "person", page: "none" };

  return json({ ok: true, answer, state: seal({ t: state.t, p: state.p || page, sent: state.sent, h: [...h, { role: "assistant", a: answer }] }) });
}
