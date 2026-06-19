import { siteMeta, contact } from "../data/portfolioData";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: contact.fullName,
  givenName: "David",
  familyName: "Quaye",
  jobTitle: contact.title,
  url: siteMeta.url,
  sameAs: [contact.github, contact.linkedin],
  email: contact.email,
  telephone: contact.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Accra",
    addressRegion: "Greater Accra",
    addressCountry: "GH",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: siteMeta.url,
  name: siteMeta.title,
  description: siteMeta.description,
};

const schemas = [personSchema, websiteSchema];

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}
