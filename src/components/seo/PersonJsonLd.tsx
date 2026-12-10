import { Helmet } from "react-helmet";

/** Stable entity id so every page's schema describes the same Matt Brown. */
export const MATT_BROWN_ID = "https://nomoreenabling.com/about#matt-brown";

interface PersonJsonLdProps {
  imageUrl: string;
}

const PersonJsonLd = ({ imageUrl }: PersonJsonLdProps) => {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": MATT_BROWN_ID,
    name: "Matt Brown",
    url: "https://nomoreenabling.com/about",
    image: imageUrl,
    jobTitle: "Professional Interventionist",
    description:
      "Matt Brown is a professional interventionist based in Oregon and founder of No More Enabling. Since 2004 he has helped families navigate addiction, treatment resistance, relapse, and recovery planning, and he travels in person to families across the United States and Western Canada.",
    homeLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressRegion: "OR", addressCountry: "US" },
    },
    knowsAbout: [
      "Addiction intervention",
      "Family addiction support",
      "Treatment resistance",
      "Family boundaries",
      "Recovery planning",
      "Codependency and enabling",
    ],
    // Person has no "founder" property; the Organization schema names him as its founder.
    affiliation: {
      "@type": "Organization",
      name: "No More Enabling",
      url: "https://nomoreenabling.com",
    },
    worksFor: {
      "@type": "Organization",
      name: "Freedom Interventions",
      url: "https://freedominterventions.com",
    },
    sameAs: [
      "https://www.tiktok.com/@mattbrowninterventionist",
      "https://www.instagram.com/mattbrowninterventionist/",
      "https://www.facebook.com/mbrownsober",

    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(personJsonLd)}</script>
    </Helmet>
  );
};

export default PersonJsonLd;
