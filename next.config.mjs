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
      // Short, sayable aliases for ads and videos.
      { source: "/free-playbook", destination: "/playbook", permanent: true },
      { source: "/free-audit", destination: "/marketing-audit", permanent: true },
      { source: "/calculator", destination: "/missed-call-calculator", permanent: true },
      { source: "/epoxy", destination: "/epoxy-flooring", permanent: true },
      { source: "/flooring", destination: "/epoxy-flooring", permanent: true },
      { source: "/detailing", destination: "/auto-detailing", permanent: true },
      { source: "/cleaners", destination: "/cleaning", permanent: true },
      { source: "/landscapers", destination: "/landscaping", permanent: true },
      { source: "/remodelers", destination: "/remodeling", permanent: true },
    ];
  },
  async rewrites() {
    return [
      // The audit video funnel is a standalone static page at public/audit/index.html.
      { source: "/audit", destination: "/audit/index.html" },
      // The ad funnels, also standalone static pages. playbook and business-check are the ones to run. The rest are kept, not used.
      { source: "/go/:funnel(playbook|business-check|speed-test|whos-taking|first-look|phone-test|second-opinion|one-team|booked)", destination: "/go/:funnel/index.html" },
    ];
  },
};

export default nextConfig;
