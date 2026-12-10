import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MATT_BROWN_ID } from "@/components/seo/PersonJsonLd";
import {
  FACTS_REVIEWED,
  INTERVENTION_HUB_PATH,
  freedomBookingUrl,
  hubProcess,
  type Helpline,
  type SourcedFact,
  type StateResource,
  type WesternState,
} from "@/data/westernInterventions";
import { trackGAConversion } from "@/lib/gaConversions";
import { trackFunnelEvent } from "@/lib/funnelAnalytics";

/** Building blocks shared by the intervention hub, region pages and metro pages. */

export const SITE = "https://nomoreenabling.com";

export const listStates = (states: WesternState[]) => {
  const names = states.map((state) => state.name);
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names.join("");
};

const trackBooking = (source: string, label: string, href: string) => {
  trackGAConversion("intervention_booking_click", { source, cta_label: label });
  void trackFunnelEvent("outbound_offer_click", {
    source: "intervention_service_area",
    targetHref: href,
    offerSlug: "freedom-interventions",
    metadata: { page: source, label },
  });
};

export const BookingButton = ({ source, label, size = "lg", className }: { source: string; label: string; size?: "lg" | "default"; className?: string }) => {
  const href = freedomBookingUrl(source);
  return (
    <Button size={size} asChild className={className}>
      <a href={href} target="_blank" rel="noopener" onClick={() => trackBooking(source, label, href)}>
        {label}
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </Button>
  );
};

export const CrisisNote = () => (
  <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-sm text-muted-foreground">
    <strong className="text-foreground">Not a crisis service.</strong> If someone is in immediate danger, call 911. If there is suicidal thinking or a threat of self-harm, call or text 988.
  </div>
);

export const ServiceJsonLd = ({
  name,
  url,
  description,
  areaServed,
  extraAreas = [],
  bookingContent,
}: {
  name: string;
  url: string;
  description: string;
  areaServed: WesternState[];
  /** Additional schema.org places, e.g. a City or the whole Country. */
  extraAreas?: Record<string, unknown>[];
  bookingContent?: string;
}) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    url,
    description,
    serviceType: "Addiction intervention",
    provider: { "@type": "Person", "@id": MATT_BROWN_ID, name: "Matt Brown" },
    areaServed: [
      ...areaServed.map((state) => ({ "@type": "State", name: state.name, address: { "@type": "PostalAddress", addressRegion: state.abbr, addressCountry: state.country ?? "US" } })),
      ...extraAreas,
    ],
    offers: {
      "@type": "Offer",
      url: freedomBookingUrl(bookingContent ?? (areaServed.length === 1 ? areaServed[0].slug : "hub")),
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "Freedom Interventions", url: "https://freedominterventions.com" },
    },
  };
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
};

export const ProcessSection = ({ compact = false }: { compact?: boolean }) => (
  <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
    <p className="text-sm uppercase tracking-wide text-primary font-medium">How an in-person intervention works</p>
    <h2 className="font-serif text-3xl font-bold text-foreground mt-2">From the first call to the intervention day</h2>
    <ol className="mt-6 grid gap-5">
      {hubProcess.map((step, index) => (
        <li key={step.title} className="grid gap-4 sm:grid-cols-[56px_1fr]">
          <span className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold" aria-hidden="true">
            {index + 1}
          </span>
          <div>
            <h3 className="font-serif text-2xl font-bold text-foreground">{step.title}</h3>
            {!compact && <p className="mt-2 text-muted-foreground leading-relaxed">{step.body}</p>}
            {compact && <p className="mt-2 text-muted-foreground leading-relaxed">{step.body.split(". ")[0]}.</p>}
          </div>
        </li>
      ))}
    </ol>
    {compact && (
      <Link to={INTERVENTION_HUB_PATH} className="mt-6 inline-flex items-center gap-1 font-medium text-primary hover:underline">
        Read the full intervention process <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    )}
  </section>
);

export const FaqSection = ({ faqs }: { faqs: readonly { question: string; answer: string }[] }) => (
  <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
    <h2 className="font-serif text-3xl font-bold text-foreground">Frequently asked questions</h2>
    <div className="mt-6 grid gap-4">
      {faqs.map((faq) => (
        <div key={faq.question} className="rounded-xl bg-secondary/40 p-4">
          <h3 className="font-semibold text-foreground">{faq.question}</h3>
          <p className="mt-2 text-muted-foreground">{faq.answer}</p>
        </div>
      ))}
    </div>
  </section>
);

export const PreparationLinks = () => (
  <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
    <p className="text-sm uppercase tracking-wide text-primary font-medium">Before you book</p>
    <h2 className="font-serif text-3xl font-bold text-foreground mt-2">Get your family on the same page</h2>
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {[
        { href: "/articles/when-is-an-addiction-intervention-necessary", label: "When is an intervention necessary?", description: "Signs that conversations alone are no longer enough." },
        { href: "/articles/how-to-plan-an-addiction-intervention", label: "How to plan an intervention", description: "What families prepare before the intervention day." },
        { href: "/helping-or-enabling", label: "Helping or enabling?", description: "A free tool to see where help has turned into rescue." },
      ].map((link) => (
        <Link key={link.href} to={link.href} className="rounded-xl border border-border bg-background p-4 hover:border-primary/40 transition-colors">
          <p className="font-medium text-foreground">{link.label}</p>
          <p className="mt-2 text-sm text-muted-foreground">{link.description}</p>
        </Link>
      ))}
    </div>
  </section>
);

export const FactList = ({ facts }: { facts: SourcedFact[] }) => (
  <div className="mt-6 grid gap-6">
    {facts.map((fact) => (
      <div key={fact.title}>
        <h3 className="font-serif text-xl font-bold text-foreground">{fact.title}</h3>
        <p className="mt-2 text-muted-foreground leading-relaxed">{fact.summary}</p>
        {fact.sources.length > 0 && (
          <p className="mt-2 text-sm text-muted-foreground">
            Source{fact.sources.length > 1 ? "s" : ""}:{" "}
            {fact.sources.map((source, index) => (
              <span key={source.url}>
                {index > 0 && "; "}
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-2 hover:underline">
                  {source.label}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    ))}
  </div>
);

export const HelplineList = ({ helplines }: { helplines: Helpline[] }) => (
  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
    {helplines.map((line) => (
      <li key={`${line.label}-${line.number}`} className="rounded-xl border border-border bg-background p-4">
        <p className="font-semibold text-foreground">{line.number}</p>
        <p className="mt-1 text-sm text-muted-foreground">{line.label}</p>
      </li>
    ))}
  </ul>
);

export const ResourceList = ({ resources }: { resources: StateResource[] }) => (
  <ul className="mt-6 grid gap-4 md:grid-cols-2">
    {resources.map((resource) => (
      <li key={resource.url} className="rounded-xl border border-border bg-background p-4">
        <a href={resource.url} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-primary">
          {resource.label}
        </a>
        {resource.description && <p className="mt-2 text-sm text-muted-foreground">{resource.description}</p>}
      </li>
    ))}
  </ul>
);

export const FactsDisclaimer = () => (
  <p className="mt-6 text-xs text-muted-foreground">
    Educational information, not legal or medical advice. Laws, phone numbers and programs change; confirm details with the official source or a local attorney before relying on them. Last reviewed {FACTS_REVIEWED}.
  </p>
);
