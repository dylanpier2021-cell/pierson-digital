// Shell for lead-magnet landing pages and thank-you pages: logo only, no menu,
// so the only thing to do on the page is the form (or the calendar).
export default function LandingShell({ children, logoLink = false }) {
  const logo = (
    <img src="/assets/logo-pd.png" alt="Pierson Digital" width="44" height="44" style={{ width: 44, height: 44, objectFit: "contain" }} />
  );
  return (
    <>
      <header className="pd-lp__top">{logoLink ? <a href="/" aria-label="Pierson Digital home">{logo}</a> : logo}</header>
      <main>{children}</main>
      <footer className="pd-lp__foot">
        <div>© 2026 Pierson Digital · <a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms</a></div>
        <p className="pd-lp__disclaimer">
          This site is not a part of the Facebook website or Facebook Inc. Additionally, this site is not endorsed by Facebook in any way. FACEBOOK is a trademark of FACEBOOK, Inc. Results vary from business to business.
        </p>
      </footer>
    </>
  );
}
