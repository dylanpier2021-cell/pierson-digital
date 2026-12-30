"use client";
// The chat in the corner of the site. It answers with /api/chat and passes people
// to Dylan with /api/chat/handoff. If the AI is off, the form to Dylan still works.
import React from "react";
import PdMark from "./PdMark";
import { GREETING, STARTERS, PAGES, LIMITS, TEXTS_BOX } from "../lib/chat/agent";
import "./chat-agent.css";

const KEEP = "pd-chat";

// The real site talks to its own server. The try-it page swaps this out.
export const siteTransport = {
  async start() {
    const r = await fetch("/api/chat", { cache: "no-store" });
    return r.ok ? r.json() : { on: false };
  },
  async send({ state, text, page }) {
    const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state, text, page }) });
    return { status: r.status, ...(await r.json().catch(() => ({}))) };
  },
  async handoff(body) {
    const r = await fetch("/api/chat/handoff", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return { status: r.status, ...(await r.json().catch(() => ({}))) };
  },
};

const I = ({ d, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const icons = {
  chat: <path d="M21 12a8 8 0 0 1-8 8H4l1.8-3A8 8 0 1 1 21 12Z" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  person: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.2-4 4.2-6 8-6s6.8 2 8 6" /></>,
  check: <path d="M5 13l4.5 4.5L19 7" />,
};

function PersonForm({ onSend, onBack, start, canGoBack }) {
  const [busy, setBusy] = React.useState(false);
  const [err, setErr] = React.useState({});
  const [problem, setProblem] = React.useState("");
  const first = React.useRef(null);
  React.useEffect(() => { if (first.current) first.current.focus({ preventScroll: true }); }, []);
  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    const v = (k) => String(f.get(k) || "").trim();
    const next = {};
    if (!v("name")) next.name = "Enter your name.";
    if (!v("phone") && !v("email")) next.phone = "Add a phone number or an email, so Dylan can reach you.";
    setErr(next); setProblem("");
    if (Object.keys(next).length) { const el = e.currentTarget.elements[Object.keys(next)[0]]; if (el) el.focus(); return; }
    setBusy(true);
    const r = await onSend({ name: v("name"), phone: v("phone"), email: v("email"), business: v("business"), need: v("need"), company_url: v("company_url"), textsOk: f.get("textsOk") === "yes" });
    if (r && r.ok) return; // this form is gone now
    setBusy(false);
    if (r && r.fields) setErr(r.fields);
    else setProblem("That didn't go through. Try once more, or email hello@piersondigitalmarketing.com.");
  };
  const field = (name, label, props = {}) => (
    <label className="pdc-f">
      <span>{label}</span>
      {props.rows ? <textarea name={name} {...props} /> : <input name={name} {...props} />}
      {err[name] && <em id={"pdc-e-" + name} role="alert">{err[name]}</em>}
    </label>
  );
  return (
    <form className="pdc-form" onSubmit={submit} noValidate>
      <strong>This goes straight to Dylan</strong>
      {field("name", "Your name", { ref: first, autoComplete: "name", maxLength: 80, "aria-invalid": !!err.name })}
      {field("phone", "Phone", { type: "tel", autoComplete: "tel", inputMode: "tel", maxLength: 40, defaultValue: start.phone, "aria-invalid": !!err.phone })}
      {field("email", "Email", { type: "email", autoComplete: "email", maxLength: 160, defaultValue: start.email, "aria-invalid": !!err.email })}
      {field("business", "Business name (optional)", { autoComplete: "organization", maxLength: 100 })}
      {field("need", "What do you need? (optional)", { rows: 2, maxLength: 600, defaultValue: start.need })}
      <div className="pdc-hp" aria-hidden="true"><input name="company_url" tabIndex={-1} autoComplete="off" /></div>
      <label className="pdc-tick"><input type="checkbox" name="textsOk" value="yes" /><span>{TEXTS_BOX}</span></label>
      {problem && <p className="pdc-problem" role="alert">{problem}</p>}
      <button type="submit" className="pdc-go" disabled={busy}>{busy ? "Sending..." : "Send to Dylan"}</button>
      {canGoBack && <button type="button" className="pdc-back" onClick={onBack}>Keep chatting</button>}
    </form>
  );
}

export default function ChatAgent({ bar = false, transport = siteTransport, startOpen = false, base = "" }) {
  const [boot, setBoot] = React.useState(null); // { ai, state }
  const [open, setOpen] = React.useState(startOpen);
  const [log, setLog] = React.useState([]);     // { who: "me" | "ai" | "ok", text, page }
  const [form, setForm] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const stateRef = React.useRef("");
  const logRef = React.useRef(null), inputRef = React.useRef(null), openerRef = React.useRef(null);
  const wasOpen = React.useRef(false);

  React.useEffect(() => {
    let live = true;
    let kept = null;
    try { kept = JSON.parse(sessionStorage.getItem(KEEP) || "null"); } catch (e) {}
    transport.start().then((b) => {
      if (!live || !b || !b.on) return;
      const fresh = kept && kept.state && Date.now() - kept.at < 11 * 3600000;
      stateRef.current = fresh ? kept.state : b.state;
      if (fresh) { setLog(kept.log || []); setForm(!!kept.form); }
      if (!b.ai) setForm(!(fresh && (kept.log || []).some((m) => m.who === "ok")));
      setBoot(b);
    }).catch(() => {});
    return () => { live = false; };
  }, [transport]);

  React.useEffect(() => {
    if (!boot || !log.length) return;
    try { sessionStorage.setItem(KEEP, JSON.stringify({ at: Date.now(), state: stateRef.current, log, form })); } catch (e) {}
  }, [boot, log, form]);

  // The newest thing said stays in view.
  React.useEffect(() => {
    const el = logRef.current;
    if (!open || !el) return;
    // With the form showing, start at the last thing said, so the form is read from its top.
    const said = form && el.querySelectorAll(".pdc-m");
    el.scrollTop = said && said.length ? said[said.length - 1].getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop - 14 : el.scrollHeight;
  }, [open, log, busy, form, boot]);

  React.useEffect(() => {
    if (open && !wasOpen.current && inputRef.current && window.matchMedia("(min-width: 700px)").matches) inputRef.current.focus();
    if (!open && wasOpen.current && openerRef.current) openerRef.current.focus();
    wasOpen.current = open;
    // On a phone the chat fills the screen, so the page behind it holds still.
    document.documentElement.classList.toggle("pdc-open", open);
    return () => document.documentElement.classList.remove("pdc-open");
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!boot) return null;

  const page = () => window.location.pathname;
  const say = async (raw) => {
    const text = String(raw || "").trim().slice(0, LIMITS.maxChars);
    if (!text || busy) return;
    setDraft(""); setForm(false); setBusy(true);
    setLog((l) => [...l, { who: "me", text }]);
    let r = null;
    try {
      r = await transport.send({ state: stateRef.current, text, page: page() });
      if (r.status === 409) { // the saved chat was too old: start a new one, once
        const b = await transport.start();
        stateRef.current = b.state;
        r = await transport.send({ state: b.state, text, page: page() });
      }
    } catch (e) { r = null; }
    setBusy(false);
    if (!r || !r.ok) {
      setLog((l) => [...l, { who: "ai", text: "I couldn't get that through. Try again, or leave your details below and it goes straight to Dylan." }]);
      setForm(true);
      return;
    }
    stateRef.current = r.state;
    setLog((l) => [...l, { who: "ai", text: r.answer.reply, page: r.answer.page }]);
    setForm(r.answer.next === "person");
    if (r.answer.next !== "person" && inputRef.current && window.matchMedia("(min-width: 700px)").matches) inputRef.current.focus();
  };
  const handoff = async (v) => {
    let r = null;
    try {
      r = await transport.handoff({ ...v, state: stateRef.current, page: page() });
      if (r.status === 409) {
        const b = await transport.start();
        stateRef.current = b.state;
        await new Promise((ok) => setTimeout(ok, 2600));
        r = await transport.handoff({ ...v, state: b.state, page: page() });
      }
    } catch (e) { return { ok: false }; }
    if (r.ok) {
      if (r.state) stateRef.current = r.state;
      setForm(false);
      if (inputRef.current && window.matchMedia("(min-width: 700px)").matches) inputRef.current.focus();
      setLog((l) => [...l, { who: "ok", text: `Thanks, ${v.name.split(/\s+/)[0]}. Dylan has your message.`, preview: r.preview }]);
    }
    return r;
  };
  // What they already typed doesn't have to be typed again.
  const mine = log.filter((m) => m.who === "me").map((m) => m.text);
  const last = mine[mine.length - 1] || "";
  const start = {
    phone: (mine.join("\n").match(/(?:\+?1[\s.-]?)?\(?\b[2-9]\d{2}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/) || [""])[0],
    email: (mine.join("\n").match(/[^\s@<>",;]+@[^\s@<>",;]+\.[a-z]{2,}/i) || [""])[0],
    need: last.length > 12 ? last : "",
  };

  return (
    <div className="pdc" data-open={open ? "true" : "false"} data-bar={bar ? "true" : "false"}>
      {!open && (
        <button ref={openerRef} type="button" className="pdc-opener" onClick={() => setOpen(true)} aria-label="Open the chat">
          <I d={icons.chat} /> <span>Ask a question</span>
        </button>
      )}
      {open && (
        <section className="pdc-panel" role="dialog" aria-label="Chat with Pierson Digital">
          <header className="pdc-head">
            <PdMark size={32} />
            <div><strong>Pierson Digital</strong><span>{boot.ai ? "AI assistant" : "Send us a message"}</span></div>
            {!form && <button type="button" className="pdc-person" onClick={() => setForm(true)}><I d={icons.person} size={15} /> Talk to a person</button>}
            <button type="button" className="pdc-x" onClick={() => setOpen(false)} aria-label="Close the chat"><I d={icons.x} /></button>
          </header>

          <div className="pdc-log" ref={logRef}>
            <div role="log" aria-live="polite" aria-label="Messages">
              <p className="pdc-m" data-who="ai">{boot.ai ? GREETING : "Hi. Leave your details and it goes straight to Dylan."}</p>
              {log.map((m, i) => (
                <div key={i} className="pdc-m" data-who={m.who}>
                  {m.who === "ok" && <I d={icons.check} size={18} />}
                  <span>{m.text}</span>
                  {m.page && PAGES[m.page] && <a href={base + PAGES[m.page].href}>{PAGES[m.page].label}</a>}
                  {m.preview && <pre><b>Preview. Nothing was sent. Dylan would get this text:</b>{"\n\n" + m.preview}</pre>}
                </div>
              ))}
              {busy && <p className="pdc-m pdc-dots" data-who="ai" aria-label="Writing an answer"><i /><i /><i /></p>}
            </div>
            {boot.ai && !log.length && !form && (
              <div className="pdc-starters">
                {STARTERS.map((s) => <button key={s} type="button" onClick={() => say(s)}>{s}</button>)}
              </div>
            )}
            {form && <PersonForm onSend={handoff} onBack={() => setForm(false)} canGoBack={boot.ai} start={start} />}
          </div>

          {boot.ai && (
            <form className="pdc-bar" onSubmit={(e) => { e.preventDefault(); say(draft); }}>
              <textarea
                ref={inputRef} rows={1} value={draft} maxLength={LIMITS.maxChars}
                placeholder="Type your question" aria-label="Type your question" enterKeyHint="send"
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); say(draft); } }}
              />
              <button type="submit" disabled={busy || !draft.trim()} aria-label="Send"><I d={icons.up} /></button>
            </form>
          )}
          <p className="pdc-foot">{boot.ai && "AI can get things wrong. "}<a href={base + "/privacy#chat"}>How we use this chat</a></p>
        </section>
      )}
    </div>
  );
}
