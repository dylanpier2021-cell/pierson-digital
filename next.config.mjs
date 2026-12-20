/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Legacy standalone service URLs → the consolidated Services page sections.
      { source: "/seo", destination: "/services#seo", permanent: true },
      { source: "/meta-ads", destination: "/services#meta-ads", permanent: true },
      { source: "/websites", destination: "/services#websites", permanent: true },
      { source: "/crm", destination: "/services#crm", permanent: true },
      // Roofing funnel — both URLs work in ads.
      { source: "/roofer", destination: "/roofers", permanent: true },
      // The old in-person audit funnel lived at /audit as a static file. /audit is
      // now the video-audit landing page; the old funnel is kept at /audit/in-person.html.
      { source: "/audit/index.html", destination: "/audit", permanent: true },
      // Short, sayable aliases for ads and videos.
      { source: "/free-playbook", destination: "/playbook", permanent: true },
      { source: "/free-audit", destination: "/audit", permanent: true },
      { source: "/calculator", destination: "/missed-call-calculator", permanent: true },
      { source: "/epoxy", destination: "/epoxy-flooring", permanent: true },
      { source: "/flooring", destination: "/epoxy-flooring", permanent: true },
      { source: "/detailing", destination: "/auto-detailing", permanent: true },
      { source: "/cleaners", destination: "/cleaning", permanent: true },
      { source: "/landscapers", destination: "/landscaping", permanent: true },
      { source: "/remodelers", destination: "/remodeling", permanent: true },
    ];
  },
};

export default nextConfig;
