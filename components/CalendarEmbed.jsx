"use client";
// GoHighLevel booking calendar, used on the thank-you pages.
import React from "react";
import { CALENDAR_ID } from "@/components/site.config";

export default function CalendarEmbed({ title = "Book a call with Pierson Digital" }) {
  React.useEffect(() => {
    if (document.querySelector('script[data-ghl-embed="true"]')) return;
    const s = document.createElement("script");
    s.src = "https://link.msgsndr.com/js/form_embed.js";
    s.async = true;
    s.dataset.ghlEmbed = "true";
    document.body.appendChild(s);
  }, []);
  return (
    <div className="pd-cal">
      <iframe
        src={"https://api.leadconnectorhq.com/widget/booking/" + CALENDAR_ID}
        id={CALENDAR_ID + "_thanks"}
        title={title}
        scrolling="no"
        loading="lazy"
      />
      <noscript>
        <p style={{ padding: 16 }}>The calendar needs JavaScript. You can also <a href="/book-a-call">book here</a>.</p>
      </noscript>
    </div>
  );
}
