"use client";
// Shared layout: Nav + Footer + tweaks wrapper for every page.
import React from "react";
import PdMark from "@/components/PdMark";
import { Icon } from "./icons";
import { TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakToggle, TweakColor } from "./tweaks";
import { LOCALES } from "./locales.data";
import OptInPrompt from "./OptInPrompt";
const { useState: useStateL, useEffect: useEffectL, useRef: useRefL } = React;

// Premium brand lockup — the PD monogram paired with a refined, letter-spaced
// wordmark, a brushed-gold hairline divider, and a small gold agency tagline.
// Restraint + metallic gold = luxury. Wordmark inherits the theme foreground so
// it flips light/dark; the gold accents read on both.
const GOLD_GRADIENT = "linear-gradient(135deg,#F6ECC9 0%,#DcC076 34%,#A9852F 64%,#EFDFA8 100%)";
const GOLD_TEXT = {
  color: "#C9A94E",
  backgroundImage: GOLD_GRADIENT,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

function BrandLogo({ compact }) {
  const mark = <PdMark size={compact ? 32 : 38} title="Pierson Digital logo" />;
  if (compact) return mark;
  return (
    <span className="pd-logo">
      {mark}
      <span className="pd-logo__word">Pierson Digital</span>
    </span>
  );
}
const SERVICES_DROPDOWN = {
  features: [
    {
      title: "SEO",
      desc: "Show up when someone nearby searches for what you do. A custom website comes with every SEO plan.",
      href: "/services#seo",
      icon: "search",
      mockKind: "steps",
    },
    {
      title: "CRM & Automation",
      desc: "Missed-call text-back, follow-up and review requests, all automatic.",
      href: "/services#crm",
      icon: "phoneMissed",
      mockKind: "sms",
    },
  ],
  items: [
    { title: "Google & Meta Ads", desc: "Paid leads from search, Facebook and Instagram.", href: "/services#meta-ads", icon: "trending" },
    { title: "Custom Websites", desc: "Lead-generating sites, live in 5–7 days.", href: "/services#websites", icon: "globe" },
    { title: "The Full Growth System", desc: "SEO + Ads + Website + CRM, all in one.", href: "/pricing", icon: "bolt" },
    { title: "All services overview", desc: "Every service, side by side.", href: "/services", icon: "arrowRight" },
  ],
};

const HOW_DROPDOWN = {
  features: [
    {
      title: "Our process, end to end",
      desc: "Every channel at full capacity, step by step.",
      href: "/how-it-works",
      icon: "bolt",
      mockKind: "steps",
    },
    {
      title: "Results",
      desc: "How we measure, and who we've built for.",
      href: "/results",
      icon: "trending",
      mockKind: "stars",
    },
  ],
  items: [
    { title: "SEO, month by month", desc: "How we get you found.", href: "/how-it-works", icon: "search" },
    { title: "Websites live in 5–7 days", desc: "From kickoff to launch.", href: "/how-it-works", icon: "calendar" },
    { title: "Why one team wins", desc: "SEO, ads, web & CRM together.", href: "/how-it-works", icon: "trending" },
    { title: "Free marketing audit", desc: "A short video of what we found.", href: "/marketing-audit", icon: "arrowUpRight" },
  ],
};

const INDUSTRIES = [
  { slug: "cleaning", label: "Cleaning" },
  { slug: "landscaping", label: "Landscaping" },
  { slug: "epoxy-flooring", label: "Epoxy & flooring" },
  { slug: "remodeling", label: "Remodeling" },
  { slug: "junk-removal", label: "Junk removal" },
  { slug: "window-cleaning", label: "Window cleaning" },
  { slug: "auto-detailing", label: "Auto detailing" },
];

const NAV_LINKS = [
  { label: "Services", href: "/services", key: "services", dropdown: SERVICES_DROPDOWN },
  { label: "How it works", href: "/how-it-works", key: "how-it-works", dropdown: HOW_DROPDOWN },
  { label: "Results", href: "/results", key: "results" },
  { label: "Pricing", href: "/pricing", key: "pricing" },
  { label: "FAQ", href: "/faq", key: "faq" },
];

// Renders the visual mock at the bottom of a featured dropdown card.
function FeatureMock({ kind }) {
  if (kind === "sms") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 4, width: "100%" }}>
        <div style={{ alignSelf: "flex-start", background: "hsl(var(--muted))", borderRadius: 12, borderBottomLeftRadius: 3, padding: "5px 10px", fontSize: 10.5, color: "hsl(var(--subtle-foreground))", maxWidth: "75%" }}>
          Sorry we missed you — how can we help?
        </div>
        <div style={{ alignSelf: "flex-end", background: "hsl(var(--accent))", color: "white", borderRadius: 12, borderBottomRightRadius: 3, padding: "5px 10px", fontSize: 10.5, maxWidth: "70%" }}>
          Need a quote today
        </div>
      </div>
    );
  }
  if (kind === "stars") {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
        <div style={{ display: "flex", gap: 3 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Icon.star key={i} size={18} stroke={0} style={{ fill: "#f59e0b" }} />
          ))}
        </div>
        <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "hsl(var(--muted-foreground))", letterSpacing: "0.04em" }}>
          Example
        </div>
      </div>
    );
  }
  if (kind === "steps") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
        {[1, 2, 3, 4].map((n, i) => (
          <React.Fragment key={n}>
            <div style={{
              width: 22, height: 22, borderRadius: "50%",
              background: i < 2 ? "hsl(var(--foreground))" : "hsl(var(--card))",
              border: "1px solid hsl(var(--border-strong))",
              color: i < 2 ? "hsl(var(--background))" : "hsl(var(--muted-foreground))",
              display: "grid", placeItems: "center",
              fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 600,
              flexShrink: 0,
            }}>{n}</div>
            {i < 3 && <div style={{ flex: 1, height: 1, background: i < 1 ? "hsl(var(--foreground))" : "hsl(var(--border-strong))" }} />}
          </React.Fragment>
        ))}
      </div>
    );
  }
  return null;
}

// Dropdown panel rendered alongside the trigger; CSS :hover on .cc-nav__item
// controls visibility (with a transition-delay so the panel stays open while
// the cursor moves between the trigger and the panel). No JS hover state.
function NavDropdown({ dropdown }) {
  return (
    <div className="cc-dropdown">
      <div className="cc-dropdown__features">
        {dropdown.features.map((f) => {
          const Ic = Icon[f.icon] || Icon.arrowRight;
          return (
            <a key={f.title} href={f.href} className="cc-dropdown__feature">
              <div className="cc-dropdown__feature-icon"><Ic size={18} /></div>
              <div className="cc-dropdown__feature-title">{f.title}</div>
              <div className="cc-dropdown__feature-desc">{f.desc}</div>
              <div className="cc-dropdown__feature-mock">
                <FeatureMock kind={f.mockKind} />
              </div>
            </a>
          );
        })}
      </div>
      <div className="cc-dropdown__items">
        {dropdown.items.map((it) => {
          const Ic = Icon[it.icon] || Icon.arrowRight;
          return (
            <a key={it.title} href={it.href} className="cc-dropdown__item">
              <div className="cc-dropdown__item-icon"><Ic size={15} /></div>
              <div>
                <div className="cc-dropdown__item-title">{it.title}</div>
                <div className="cc-dropdown__item-desc">{it.desc}</div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

function NavItem({ link, active }) {
  const has = !!link.dropdown;
  return (
    <div className="cc-nav__item">
      <a
        href={link.href}
        className="cc-nav__link"
        data-active={active === link.key ? "true" : "false"}
        data-has-dropdown={has ? "true" : "false"}
        style={!has && active === link.key ? { color: "hsl(var(--foreground))", background: "hsl(var(--muted))" } : null}
        aria-haspopup={has ? "true" : undefined}
      >
        {link.label}
        {has && <Icon.chevronDown size={11} stroke={2} />}
      </a>
      {has && <NavDropdown dropdown={link.dropdown} />}
    </div>
  );
}

function Nav({ active }) {
  const [scrolled, setScrolled] = useStateL(false);
  const [mobileOpen, setMobileOpen] = useStateL(false);
  useEffectL(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
    {active !== "book" && active !== "home" && active !== null && (
      <a href="/playbook" className="pd-announce">
        <span className="pd-announce__tag">FREE</span>
        <span><strong>The Lead Leak Playbook is live:</strong> 7 places you're losing customers.</span>
        <span className="pd-announce__go">Get the playbook free <Icon.arrowRight size={16} /></span>
      </a>
    )}
    <nav className="cc-nav" data-scrolled={scrolled ? "true" : "false"}>
      <div className="cc-container cc-nav__inner">
        <a href="/" className="cc-nav__brand cc-brand">
          <span className="pd-only-desktop"><BrandLogo /></span>
          <span className="pd-only-mobile"><BrandLogo compact /></span>
        </a>
        <div className="cc-nav__links pd-only-desktop">
          {NAV_LINKS.map((l) => (
            <NavItem key={l.key} link={l} active={active} />
          ))}
        </div>
        <div className="cc-nav__cta">
          {CONTACT.phoneLabel && (
            <a href={`tel:${CONTACT.phoneHref}`} className="pd-nav-phone" aria-label={`Call ${CONTACT.phoneLabel}`}>
              <Icon.phone size={16} /> <span className="pd-nav-phone__n">{CONTACT.phoneLabel}</span>
            </a>
          )}
          <a href="/playbook" className="cc-btn cc-btn--blue cc-btn--sm">
            Get the free playbook
          </a>
          <button className="cc-btn cc-btn--ghost cc-btn--sm pd-only-mobile pd-flex" style={{ width: 44, height: 44, padding: 0, justifyContent: "center", borderRadius: "50%" }} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu" aria-expanded={mobileOpen ? "true" : "false"}>
            {mobileOpen ? <Icon.x size={16} /> : <Icon.menu size={16} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="pd-only-mobile" style={{ borderTop: "1px solid hsl(var(--border))", background: "hsl(var(--background))" }}>
          <div className="cc-container" style={{ padding: "12px 24px" }}>
            {NAV_LINKS.map((l) => (
              <React.Fragment key={l.key}>
                <a href={l.href} className="cc-nav__link" style={{ display: "block", padding: "12px 8px", fontWeight: 600 }}>
                  {l.label}
                </a>
                {l.dropdown && (
                  <div style={{ paddingLeft: 16, marginBottom: 4 }}>
                    {[...l.dropdown.features, ...l.dropdown.items].map((s) => (
                      <a key={s.title} href={s.href} className="cc-nav__link" style={{ display: "block", padding: "8px 8px", fontSize: 13, color: "hsl(var(--muted-foreground))" }}>
                        {s.title}
                      </a>
                    ))}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </nav>
    </>
  );
}

// Real business contact, surfaced in the footer.
// phoneLabel is intentionally empty until a public number is provided —
// the phone row stays hidden rather than showing a placeholder. Pierson is
// booking-first: the primary contact path is the free strategy call.
const CONTACT = {
  // Same number as the Google listing. Empty label = no phone shown anywhere.
  phoneLabel: "(217) 403-9772",
  phoneHref: "+12174039772",
  email: "hello@piersondigitalmarketing.com",
  location: "Offices in Champaign, Dallas and Nashville · Working with owners across the US",
};
// No public social profiles wired yet — add Instagram/Facebook/LinkedIn URLs here to show icons.
const SOCIALS = [];

function Footer() {
  const cols = [
    { h: "Product", links: [
      { l: "Services overview", href: "/services" },
      { l: "How it works", href: "/how-it-works" },
      { l: "Pricing", href: "/pricing" },
      { l: "Results", href: "/results" },
      { l: "FAQ", href: "/faq" },
    ]},
    { h: "Free stuff", links: [
      { l: "Lead Leak Playbook", href: "/playbook" },
      { l: "Free marketing audit", href: "/marketing-audit" },
      { l: "Missed-call calculator", href: "/missed-call-calculator" },
    ]},
    { h: "Services", links: [
      { l: "SEO", href: "/services#seo" },
      { l: "Google & Meta Ads", href: "/services#meta-ads" },
      { l: "Custom Websites", href: "/services#websites" },
      { l: "CRM & Automation", href: "/services#crm" },
    ]},
    { h: "Industries", links: INDUSTRIES.map((i) => ({ l: i.label, href: "/" + i.slug })).concat([{ l: "Roofing", href: "/roofers" }]) },
    { h: "Company", links: [
      { l: "Book a call", href: "/book-a-call" },
      { l: "Contact", href: "/book-a-call" },
      { l: "Our work", href: "/work" },
      { l: "Privacy Policy", href: "/privacy" },
      { l: "Terms & Conditions", href: "/terms" },
    ]},
  ];
  return (
    <footer className="cc-footer">
      <div className="cc-container">
        <div className="cc-footer__grid">
          <div>
            <a href="/" className="cc-nav__brand cc-brand" style={{ marginBottom: 16, display: "inline-flex" }}>
              <BrandLogo />
            </a>
            <p style={{ fontSize: 14, color: "hsl(var(--muted-foreground))", lineHeight: 1.6, maxWidth: 320, margin: "12px 0 0" }}>
              Marketing for home-service and local businesses across the US. SEO, Google and Meta ads, short-form content, websites and CRM follow-up, run by one team. Headquartered in Champaign, IL, with teams in Dallas, TX and Nashville, TN.
            </p>

            {/* Contact */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, margin: "20px 0 0", fontSize: 13.5 }}>
              <a href={`tel:${CONTACT.phoneHref}`} style={{ display: CONTACT.phoneLabel ? "inline-flex" : "none", alignItems: "center", gap: 9, color: "hsl(var(--foreground))", textDecoration: "none", fontWeight: 500 }}>
                <Icon.phone size={15} style={{ color: "hsl(var(--muted-foreground))", flexShrink: 0 }} /> {CONTACT.phoneLabel}
              </a>
              <a href={`mailto:${CONTACT.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 9, color: "hsl(var(--muted-foreground))", textDecoration: "none" }}>
                <Icon.mail size={15} style={{ flexShrink: 0 }} /> Email us
              </a>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 9, color: "hsl(var(--muted-foreground))" }}>
                <Icon.mapPin size={15} style={{ flexShrink: 0 }} /> {CONTACT.location}
              </span>
            </div>

            {/* Social */}
            {SOCIALS.length > 0 && (
              <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                {SOCIALS.map((s) => {
                  const Ic = Icon[s.icon];
                  return (
                    <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}
                      style={{ width: 36, height: 36, borderRadius: 9, border: "1px solid hsl(var(--border))", display: "grid", placeItems: "center", color: "hsl(var(--muted-foreground))", background: "hsl(var(--card))", transition: "all 0.18s var(--ease-default)" }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = "hsl(var(--accent))"; e.currentTarget.style.borderColor = "hsl(var(--accent))"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = "hsl(var(--muted-foreground))"; e.currentTarget.style.borderColor = "hsl(var(--border))"; }}>
                      <Ic size={17} />
                    </a>
                  );
                })}
              </div>
            )}

            {/* Meta / Facebook disclaimer — we run Meta Ads + a Meta Pixel */}
            <p style={{ fontSize: 11.5, color: "hsl(var(--muted-foreground))", lineHeight: 1.6, maxWidth: 340, margin: "20px 0 0", opacity: 0.75 }}>
              This site is not a part of the Facebook website or Facebook Inc. Additionally, this site is not endorsed by Facebook in any way. FACEBOOK is a trademark of FACEBOOK, Inc. Results may vary. Testimonials are not claimed to represent typical results.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h} className="cc-footer__col">
              <h5>{c.h}</h5>
              {c.links.map((l) => <a key={l.l} href={l.href}>{l.l}</a>)}
            </div>
          ))}
        </div>

        {/* Areas we serve — internal links to every localized landing page */}
        <div style={{ borderTop: "1px solid hsl(var(--border))", paddingTop: 24, marginTop: 8 }}>
          <h5 style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "var(--font-mono)", color: "hsl(var(--muted-foreground))", margin: "0 0 14px", fontWeight: 500 }}>
            Offices
          </h5>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px", marginBottom: 22 }}>
            {[["Champaign, IL", "/champaign"], ["Dallas, TX", "/texas"], ["Nashville, TN", "/tennessee"]].map(([l, h]) => (
              <a key={l} href={h} style={{ fontSize: 13, color: "hsl(var(--foreground))", textDecoration: "none", whiteSpace: "nowrap", fontWeight: 500 }}>{l}</a>
            ))}
          </div>
          <h5 style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "var(--font-mono)", color: "hsl(var(--muted-foreground))", margin: "0 0 14px", fontWeight: 500 }}>
            Also serving
          </h5>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px" }}>
            {LOCALES.filter((l) => l.slug !== "champaign").map((l) => (
              <a key={l.slug} href={`/${l.slug}`} style={{ fontSize: 13, color: "hsl(var(--muted-foreground))", textDecoration: "none", whiteSpace: "nowrap" }}>
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="cc-footer__bottom">
          <span>© 2026 Pierson Digital. All rights reserved.</span>
          <span style={{ display: "inline-flex", gap: 18, flexWrap: "wrap" }}>
            <a href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy Policy</a>
            <a href="/terms" style={{ color: "inherit", textDecoration: "none" }}>Terms &amp; Conditions</a>
          </span>
          <span>PIERSON DIGITAL · CHAMPAIGN · DALLAS · NASHVILLE</span>
        </div>
      </div>
    </footer>
  );
}

// Small page-hero used by inner pages (not the home hero, that's its own thing).
function PageHero({ eyebrow, title, sub, cta, ctaHref = "/book-a-call", children }) {
  return (
    <section className="cc-section cc-section--card cc-section--hero">
      <div className="cc-container" style={{ position: "relative", textAlign: "center" }}>
        <div className="cc-stack-md" style={{ maxWidth: 760, margin: "0 auto", alignItems: "center" }}>
          {eyebrow && <div className="cc-eyebrow">{eyebrow}</div>}
          <h1 className="cc-h1" style={{ fontSize: "clamp(40px, 5vw, 64px)" }}>{title}</h1>
          {sub && <p className="cc-lede" style={{ maxWidth: 640, margin: "0 auto" }}>{sub}</p>}
          {cta && (
            <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap", justifyContent: "center" }}>
              {typeof ctaHref === "string" && ctaHref.startsWith("#") ? (
                <button
                  type="button"
                  className="cc-btn"
                  onClick={() => {
                    const el = document.querySelector(ctaHref);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                >{cta} <Icon.arrowUpRight size={14} /></button>
              ) : (
                <a href={ctaHref} className="cc-btn">{cta} <Icon.arrowUpRight size={14} /></a>
              )}
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Small "in-page CTA" block reused on every subpage
function CTABlock({ title = "Get the free Lead Leak Playbook.", sub = "The 7 places local businesses lose customers, and how to fix each one this week. A ten-minute read.", cta = "Get the free playbook", href = "/playbook" }) {
  return (
    <section className="cc-section" style={{ padding: "32px 0 96px" }}>
      <div style={{ margin: "0 14px" }}>
        <div style={{
          padding: "104px 40px 136px",
          textAlign: "center",
          background: "hsl(var(--card))",
          border: "1px solid hsl(var(--border))",
          borderRadius: 32,
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Aurora glow fanning up from the bottom + dot grid */}
          <div className="cc-aurora" aria-hidden="true">
            <div className="cc-aurora__glow" />
            <div className="cc-aurora__dots" />
          </div>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div className="cc-eyebrow" style={{ marginBottom: 12 }}>READY WHEN YOU ARE</div>
            <h2 className="cc-h2" style={{ maxWidth: 720, margin: "0 auto" }}>{title}</h2>
            <p className="cc-lede" style={{ margin: "16px auto 32px" }}>{sub}</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href={href} className="cc-btn cc-btn--lg">{cta} <Icon.arrowUpRight size={14} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Fixed bottom bar on phones, on every page with the menu (not on the booking
// page, where the calendar is the one thing to do).
function MobileBar({ active }) {
  // On the homepage the form is already the first screen, so the bar waits
  // until it has scrolled away, and leads back up to it.
  const home = active === "home";
  const [past, setPast] = useStateL(!home);
  useEffectL(() => {
    if (!home) return;
    const onScroll = () => {
      const form = document.getElementById("get-it");
      const last = document.getElementById("final");
      setPast(!!form && form.getBoundingClientRect().bottom < 0 && !(last && last.getBoundingClientRect().top < window.innerHeight * 0.6));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);
  if (active === "book" || active === null || !past) return null;
  return (
    <div className="pd-mbar pd-only-mobile">
      <a href={home ? "#get-it" : "/playbook"}>Get the free playbook <Icon.arrowRight size={16} /></a>
    </div>
  );
}

// Layout wrapper: nav + page + footer + tweaks (accent/dark only — variant is per page)
const TWEAK_DEFAULTS_SHARED = /*EDITMODE-BEGIN*/{
  "dark": false,
  "accent": "#0B2A1F"
}/*EDITMODE-END*/;

const ACCENT_PRESETS = {
  "#0B2A1F": { h: 159, s: 59, l: 10, soft_l: 94 }, // British Racing Green (brand)
  "#5A1EE6": { h: 258, s: 80, l: 51, soft_l: 96 },
  "#2563EB": { h: 217, s: 91, l: 60, soft_l: 96 },
  "#219045": { h: 142, s: 63, l: 35, soft_l: 94 },
  "#0F172A": { h: 222, s: 47, l: 11, soft_l: 96 },
  "#059669": { h: 158, s: 91, l: 32, soft_l: 94 },
};

function Layout({ active, children }) {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS_SHARED);
  useEffectL(() => {
    const root = document.documentElement;
    const preset = ACCENT_PRESETS[t.accent] || ACCENT_PRESETS["#0B2A1F"];
    root.style.setProperty("--accent", `${preset.h} ${preset.s}% ${preset.l}%`);
    root.style.setProperty("--accent-soft", `${preset.h} ${preset.s}% ${preset.soft_l}%`);
    root.style.setProperty("--ring", `${preset.h} ${preset.s}% ${preset.l}%`);
    root.dataset.theme = t.dark ? "dark" : "light";
  }, [t.accent, t.dark]);

  return (
    <>
      <Nav active={active} />
      <main>{children}</main>
      <Footer />
      <MobileBar active={active} />
      {active !== "book" && active !== null && <OptInPrompt />}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Look & feel">
          <TweakColor
            label="Accent color"
            value={t.accent}
            options={["#0B2A1F", "#5A1EE6", "#2563EB", "#0F172A"]}
            onChange={(v) => setTweak("accent", v)}
          />
          <TweakToggle
            label="Dark mode"
            value={t.dark}
            onChange={(v) => setTweak("dark", v)}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

export { Nav, Footer, Layout, PageHero, CTABlock, NAV_LINKS, INDUSTRIES };
