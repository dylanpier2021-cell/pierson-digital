import "./globals.css";
import { VISITOR_COUNT, VISITOR_SCRIPT } from "@/components/visitorCount";

export const metadata = {
  metadataBase: new URL("https://piersondigitalmarketing.com"),
  title: {
    default: "Marketing for Home-Service and Local Businesses | SEO, Ads, Websites and CRM | Pierson Digital",
    template: "%s | Pierson Digital",
  },
  description:
    "Pierson Digital runs SEO, Google and Meta ads, short-form content, websites and CRM follow-up for home-service and local businesses across the US. Start with the free Lead Leak Playbook.",
  keywords: [
    "marketing for home service businesses",
    "home service marketing agency",
    "local business marketing agency",
    "marketing for cleaning companies",
    "marketing for landscapers",
    "marketing for remodeling contractors",
    "digital marketing agency",
    "Google Ads",
    "SEO",
    "Meta Ads",
    "Facebook ads",
    "Instagram ads",
    "custom websites",
    "web design",
    "CRM",
    "marketing automation",
    "missed-call text-back",
    "local SEO",
    "lead generation",
  ],
  icons: {
    icon: [{ url: "/assets/favicon-pd.svg", type: "image/svg+xml" }, { url: "/assets/favicon-pd.png", type: "image/png" }],
    apple: "/assets/favicon-pd.png",
  },
  openGraph: {
    type: "website",
    siteName: "Pierson Digital",
    title: "Marketing for Home-Service and Local Businesses | Pierson Digital",
    description:
      "SEO, Google and Meta ads, short-form content, websites and CRM follow-up for home-service and local businesses across the US. Start with the free Lead Leak Playbook.",
    url: "https://piersondigitalmarketing.com",
    images: ["/assets/favicon-pd.png"],
  },
};

const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: "Pierson Digital",
  url: "https://piersondigitalmarketing.com",
  email: "hello@piersondigitalmarketing.com",
  description:
    "Marketing agency for home-service and local businesses across the United States: SEO, Google and Meta ads, short-form content, websites, and CRM automation. Based in Champaign, Illinois.",
  address: { "@type": "PostalAddress", addressLocality: "Champaign", addressRegion: "IL", addressCountry: "US" },
  areaServed: { "@type": "Country", name: "United States" },
  knowsAbout: ["Local SEO", "Google Ads", "Meta Ads", "Short-form video", "Web design", "CRM automation", "Missed-call text-back"],
  sameAs: [],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    url: "https://piersondigitalmarketing.com/book-a-call",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }}
        />
        {/* Meta Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1478279757334117');
fbq('track', 'PageView');`,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src="https://www.facebook.com/tr?id=1478279757334117&ev=PageView&noscript=1"
          />
        </noscript>
      </head>
      <body>
        {children}
        {process.env.VERCEL_ENV === "production" && (
          <>
            <script dangerouslySetInnerHTML={{ __html: VISITOR_COUNT }} />
            <script defer src={VISITOR_SCRIPT} />
          </>
        )}
      </body>
    </html>
  );
}
