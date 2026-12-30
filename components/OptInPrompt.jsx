"use client";
// Primary-magnet prompt, shown once per visitor:
//   desktop: a pop-up when the cursor leaves through the top of the window
//   mobile:  a small slide-up after 25 seconds
// Never shown to someone who already opted in, or on landing / thank-you pages
// (those don't render this component).
import React from "react";
import OptInForm, { OPTED_IN_KEY } from "@/components/OptInForm";
import { Icon } from "@/components/icons";

const SEEN_KEY = "pd-prompt-seen";
const MOBILE_DELAY_MS = 25000;

export default function OptInPrompt() {
  const [mode, setMode] = React.useState(null); // "popup" | "slide" | null
  const closeRef = React.useRef(null);

  React.useEffect(() => {
    let seen = false;
    try { seen = !!localStorage.getItem(SEEN_KEY) || !!localStorage.getItem(OPTED_IN_KEY); } catch (e) {}
    if (seen) return;
    const chatting = () => document.documentElement.classList.contains("pdc-open");
    const show = (m) => {
      if (chatting()) return; // never over an open chat
      try { localStorage.setItem(SEEN_KEY, "1"); } catch (e) {}
      setMode(m);
    };
    const touch = window.matchMedia("(max-width: 899px), (pointer: coarse)").matches;
    if (touch) {
      const t = setTimeout(() => show("slide"), MOBILE_DELAY_MS);
      return () => clearTimeout(t);
    }
    // Arm after a few seconds so it can't fire on arrival.
    let armed = false;
    const arm = setTimeout(() => { armed = true; }, 5000);
    const onLeave = (e) => {
      if (!armed || chatting() || e.clientY > 0 || e.relatedTarget) return;
      document.removeEventListener("mouseout", onLeave);
      show("popup");
    };
    document.addEventListener("mouseout", onLeave);
    return () => { clearTimeout(arm); document.removeEventListener("mouseout", onLeave); };
  }, []);

  React.useEffect(() => {
    if (mode !== "popup") return;
    if (closeRef.current) closeRef.current.focus();
    const onKey = (e) => { if (e.key === "Escape") setMode(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mode]);

  if (!mode) return null;

  if (mode === "slide") {
    return (
      <div className="pd-slide" role="complementary" aria-label="Free playbook">
        <button className="pd-prompt__x" onClick={() => setMode(null)} aria-label="Close"><Icon.x size={16} /></button>
        <strong>Before you go: the free Lead Leak Playbook.</strong>
        <span>The 7 places local businesses lose customers, and how to fix each one this week.</span>
        <a href="/playbook">Get the free playbook</a>
      </div>
    );
  }

  return (
    <div className="pd-prompt__scrim" onClick={(e) => { if (e.target === e.currentTarget) setMode(null); }}>
      <div className="pd-prompt" role="dialog" aria-modal="true" aria-labelledby="pd-prompt-title">
        <button ref={closeRef} className="pd-prompt__x" onClick={() => setMode(null)} aria-label="Close"><Icon.x size={16} /></button>
        <h2 id="pd-prompt-title">Leaving? Take the playbook with you.</h2>
        <p>The 7 places local businesses lose customers, and how to fix each one this week. Free.</p>
        <OptInForm magnet="playbook" compact />
      </div>
    </div>
  );
}
