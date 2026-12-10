import { Helmet } from "react-helmet";
import { MATT_BROWN_ID } from "@/components/seo/PersonJsonLd";
import { INTERVENTION_HUB_PATH, serviceRegions } from "@/data/westernInterventions";

const mattBrown = {
  "@type": "Person",
  "@id": MATT_BROWN_ID,
  name: "Matt Brown",
  jobTitle: "Professional Interventionist",
  url: "https://nomoreenabling.com/about",
};

const areaServed = [
  { "@type": "Country", name: "United States" },
  ...serviceRegions.map((region) => ({ "@type": "State", name: region.name, address: { "@type": "PostalAddress", addressRegion: region.abbr, addressCountry: region.country ?? "US" } })),
];

const OrganizationJsonLd = () => {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "No More Enabling",
    url: "https://nomoreenabling.com",
    logo: "https://nomoreenabling.com/favicon.jpg",
    description:
      "Educational resource for families affected by addiction, codependency, and enabling behaviors. Founded by Matt Brown, a professional interventionist based in Oregon who serves families across the United States and Western Canada.",
    founder: mattBrown,

    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-458-298-8002",
      email: "matt@nomoreenabling.com",
      contactType: "family addiction support",
      availableLanguage: "English",
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "No More Enabling",
    url: "https://nomoreenabling.com",
    description:
      "Practical education for families trying to stop enabling addiction without losing themselves in the process.",
    publisher: {
      "@type": "Organization",
      name: "No More Enabling",
    },
    inLanguage: "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://nomoreenabling.com/articles?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  const professionalServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Matt Brown Addiction Intervention and Family Coaching",
    url: `https://nomoreenabling.com${INTERVENTION_HUB_PATH}`,
    image: "https://nomoreenabling.com/favicon.jpg",
    description:
      "In-person addiction interventions and family coaching from Oregon-based interventionist Matt Brown, who travels to families across the United States and in Western Canada. Intervention requests are handled by Freedom Interventions.",
    founder: mattBrown,
    address: { "@type": "PostalAddress", addressRegion: "OR", addressCountry: "US" },
    areaServed,
    serviceType: [
      "Addiction intervention",
      "Family addiction coaching",
      "Alcohol intervention",
      "Family boundaries coaching",
      "Treatment resistance consultation",
    ],
    telephone: "+1-458-298-8002",
    email: "matt@nomoreenabling.com",

  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(organizationJsonLd)}</script>
      <script type="application/ld+json">{JSON.stringify(websiteJsonLd)}</script>
      <script type="application/ld+json">{JSON.stringify(professionalServiceJsonLd)}</script>
    </Helmet>
  );
};

export default OrganizationJsonLd;
