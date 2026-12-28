import Caller from "@/components/pages/Caller";

export const metadata = {
  title: { absolute: "Dylan Pierson, Pierson Digital: Why I Called You" },
  description: "Got a call from Dylan at Pierson Digital? Here's who I am, why I called, what we'd go over in 30 minutes, and real numbers from client ad accounts.",
  alternates: { canonical: "/dylan" },
  openGraph: { title: "Got a call from Dylan?", description: "Who I am, why I called, and what we'd go over.", url: "/dylan" },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dylan Pierson",
  jobTitle: "Founder",
  url: "https://piersondigitalmarketing.com/dylan",
  worksFor: { "@type": "Organization", name: "Pierson Digital", url: "https://piersondigitalmarketing.com" },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <Caller />
    </>
  );
}
