"use client";
// GoHighLevel booking calendar, used on the thank-you pages.
import React from "react";
import { CALENDAR_ID } from "@/components/site.config";
import { VISITOR_KEY } from "@/components/OptInForm";

const BOOKING_URL = "https://api.leadconnectorhq.com/widget/booking/" + CALENDAR_ID;

// Someone who just filled in our form shouldn't have to type it all again.
function bookingUrl() {
  try {
    const v = JSON.parse(sessionStorage.getItem(VISITOR_KEY) || "{}");
    const qs = new URLSearchParams();
    ["first_name", "email", "phone"].forEach((k) => { if (typeof v[k] === "string" && v[k].trim()) qs.set(k, v[k].trim()); });
    return qs.toString() ? BOOKING_URL + "?" + qs.toString() : BOOKING_URL;
  } catch (err) { return BOOKING_URL; }
}

export default function CalendarEmbed({ title = "Book a call with Pierson Digital" }) {
  const [src, setSrc] = React.useState("");
  React.useEffect(() => {
    setSrc(bookingUrl());
    if (document.querySelector('script[data-ghl-embed="true"]')) return;
    const s = document.createElement("script");
    s.src = "https://link.msgsndr.com/js/form_embed.js";
    s.async = true;
    s.dataset.ghlEmbed = "true";
    document.body.appendChild(s);
  }, []);
  return (
    <div className="pd-cal">
      {src && <iframe
        src={src}
        id={CALENDAR_ID + "_thanks"}
        title={title}
        scrolling="no"
        loading="lazy"
      />}
      <noscript>
        <p style={{ padding: 16 }}>The calendar needs JavaScript. You can also <a href="/book-a-call">book here</a>.</p>
      </noscript>
    </div>
  );
}
