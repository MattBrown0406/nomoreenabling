import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ArrowRight, CheckCircle2, ExternalLink, MapPin, ShieldCheck, TriangleAlert } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SEOHead from "@/components/seo/SEOHead";
import FAQJsonLd from "@/components/seo/FAQJsonLd";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import PersonJsonLd, { MATT_BROWN_ID } from "@/components/seo/PersonJsonLd";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/NotFound";
import {
  FACTS_REVIEWED,
  INTERVENTION_HUB_PATH,
  freedomBookingUrl,
  getWesternState,
  hubFaqs,
  hubProcess,
  westernStates,
  type WesternState,
} from "@/data/westernInterventions";
import { trackGAConversion } from "@/lib/gaConversions";
import { trackFunnelEvent } from "@/lib/funnelAnalytics";
import mattHeadshot from "@/assets/matt-brown-headshot.jpeg";

const SITE = "https://nomoreenabling.com";

const listStates = (states: WesternState[]) => {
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

const BookingButton = ({ source, label, size = "lg", className }: { source: string; label: string; size?: "lg" | "default"; className?: string }) => {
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

const CrisisNote = () => (
  <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-sm text-muted-foreground">
    <strong className="text-foreground">Not a crisis service.</strong> If someone is in immediate danger, call 911. If there is suicidal thinking or a threat of self-harm, call or text 988.
  </div>
);

const ServiceJsonLd = ({ name, url, description, areaServed }: { name: string; url: string; description: string; areaServed: WesternState[] }) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    url,
    description,
    serviceType: "Addiction intervention",
    provider: { "@type": "Person", "@id": MATT_BROWN_ID, name: "Matt Brown" },
    areaServed: areaServed.map((state) => ({ "@type": "State", name: state.name, address: { "@type": "PostalAddress", addressRegion: state.abbr, addressCountry: "US" } })),
    offers: {
      "@type": "Offer",
      url: freedomBookingUrl(areaServed.length === 1 ? areaServed[0].slug : "hub"),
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

const ProcessSection = ({ compact = false }: { compact?: boolean }) => (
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

const FaqSection = ({ faqs }: { faqs: readonly { question: string; answer: string }[] }) => (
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

const PreparationLinks = () => (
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

const HubPage = () => {
  const url = `${SITE}${INTERVENTION_HUB_PATH}`;
  const description =
    "Professional addiction interventionist Matt Brown is based in Oregon and travels in person to families in 11 western states, from Washington to New Mexico.";
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title="Addiction Intervention Services in the Western U.S."
        description={description}
        canonicalUrl={url}
        keywords="addiction interventionist western united states, intervention services, professional interventionist Oregon, in-person addiction intervention, drug and alcohol intervention"
      />
      <ServiceJsonLd name="In-person addiction intervention services in the western United States" url={url} description={description} areaServed={westernStates} />
      <FAQJsonLd faqs={[...hubFaqs]} />
      <PersonJsonLd imageUrl={`${SITE}${mattHeadshot}`} />
      <BreadcrumbJsonLd items={[{ name: "Home", url: SITE }, { name: "Intervention services", url }]} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Addiction intervention services by state",
            itemListElement: westernStates.map((state, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `Addiction intervention services in ${state.name}`,
              url: `${SITE}${INTERVENTION_HUB_PATH}/${state.slug}`,
            })),
          })}
        </script>
      </Helmet>
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-medium mb-6">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Western U.S. intervention services
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                In-person addiction intervention services across the western United States
              </h1>
              <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl">
                Matt Brown is a professional interventionist based in Oregon who has worked with families affected by addiction since 2004. He travels in person to families in {listStates(westernStates)}.
              </p>
              <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <p className="text-sm uppercase tracking-wide text-primary font-medium">Direct answer</p>
                <h2 className="font-serif text-2xl font-bold text-foreground mt-2">{hubFaqs[0].question}</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{hubFaqs[0].answer}</p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <BookingButton source="hub" label="Book an intervention consultation" />
                <Button variant="outline" size="lg" asChild>
                  <a href="#states">Find your state</a>
                </Button>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <img src={mattHeadshot} alt="Matt Brown, professional interventionist" width={96} height={96} className="h-24 w-24 rounded-full object-cover" />
              <h2 className="font-serif text-2xl font-bold text-foreground mt-4">An intervention may fit when</h2>
              <ul className="mt-5 space-y-4">
                {[
                  "Treatment keeps getting refused or delayed",
                  "Your loved one agrees in the moment but nothing changes",
                  "The family is divided about money, housing or consequences",
                  "Consequences and safety risks are escalating",
                ].map((sign) => (
                  <li key={sign} className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span className="text-foreground">{sign}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6"><CrisisNote /></div>
            </div>
          </div>
        </section>

        <section id="states" className="border-y border-border bg-secondary/30 py-14 scroll-mt-24">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">States where Matt travels to families</h2>
            <p className="mt-3 text-muted-foreground max-w-3xl">
              Each state page covers the local facts families ask about before an intervention, such as whether a court can order treatment for addiction, state help lines and naloxone access.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {westernStates.map((state) => (
                <li key={state.slug}>
                  <Link
                    to={`${INTERVENTION_HUB_PATH}/${state.slug}`}
                    className="block h-full rounded-xl border border-border bg-card p-5 hover:border-primary/50 transition-colors"
                  >
                    <span className="font-serif text-xl font-bold text-foreground">{state.name}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{state.metros.slice(0, 4).join(" · ")}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                      Intervention services in {state.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="container mx-auto px-4 py-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-8">
              <ProcessSection />
              <PreparationLinks />
              <FaqSection faqs={hubFaqs} />
            </div>
            <aside>
              <div className="rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24">
                <ShieldCheck className="h-6 w-6 text-primary" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-bold text-foreground mt-3">Talk it through first</h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  A private consultation with Freedom Interventions is the first step. You do not need to have decided on an intervention yet.
                </p>
                <BookingButton source="hub_sidebar" label="Book a consultation" size="default" className="w-full mt-5" />
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const StatePage = ({ state }: { state: WesternState }) => {
  const url = `${SITE}${INTERVENTION_HUB_PATH}/${state.slug}`;
  const title = `Addiction Intervention Services in ${state.name}`;
  const description =
    state.slug === "oregon"
      ? `Oregon-based interventionist Matt Brown meets families in person in Portland, Salem, Eugene, Bend and statewide. What Oregon families should know first.`
      : `Interventionist Matt Brown travels from Oregon to families in ${state.name}, including ${state.metros[0]} and ${state.metros[1]}. What ${state.name} families should know first.`;
  const others = westernStates.filter((other) => other.slug !== state.slug);
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title={title}
        description={description}
        canonicalUrl={url}
        keywords={`addiction intervention ${state.name}, interventionist ${state.name}, drug intervention ${state.metros[0]}, alcohol intervention ${state.name}, family intervention ${state.abbr}`}
      />
      <ServiceJsonLd name={`In-person addiction intervention services in ${state.name}`} url={url} description={description} areaServed={[state]} />
      <FAQJsonLd faqs={state.faqs} />
      <PersonJsonLd imageUrl={`${SITE}${mattHeadshot}`} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Intervention services", url: `${SITE}${INTERVENTION_HUB_PATH}` },
          { name: state.name, url },
        ]}
      />
      <Header />
      <main className="flex-1">
        <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-8 text-sm text-muted-foreground">
          <Link to={INTERVENTION_HUB_PATH} className="hover:text-primary">Intervention services</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-foreground">{state.name}</span>
        </nav>
        <section className="container mx-auto px-4 pt-8 pb-14 md:pb-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-medium mb-6">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {state.name} intervention services
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Addiction intervention services in {state.name}
              </h1>
              <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl">{state.travel}</p>
              <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <p className="text-sm uppercase tracking-wide text-primary font-medium">Direct answer</p>
                <h2 className="font-serif text-2xl font-bold text-foreground mt-2">{state.faqs[0].question}</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{state.faqs[0].answer}</p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <BookingButton source={state.slug} label={`Book an intervention consultation`} />
                <Button variant="outline" size="lg" asChild>
                  <a href="#state-facts">What {state.abbr} families should know</a>
                </Button>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <img src={mattHeadshot} alt="Matt Brown, professional interventionist" width={96} height={96} className="h-24 w-24 rounded-full object-cover" />
              <h2 className="font-serif text-2xl font-bold text-foreground mt-4">Serving families across {state.name}</h2>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-foreground">
                {state.metros.map((metro) => (
                  <li key={metro} className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary flex-shrink-0" aria-hidden="true" />
                    {metro}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">and the rest of {state.name}. Matt travels to the family's location for the intervention.</p>
              <div className="mt-6"><CrisisNote /></div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-8">
              <section id="state-facts" className="rounded-2xl border border-border bg-card p-6 md:p-8 scroll-mt-24">
                <p className="text-sm uppercase tracking-wide text-primary font-medium">Before an intervention in {state.name}</p>
                <h2 className="font-serif text-3xl font-bold text-foreground mt-2">What {state.name} families should know</h2>
                <div className="mt-6 grid gap-6">
                  {state.facts.map((fact) => (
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
                <p className="mt-6 text-xs text-muted-foreground">
                  Educational information, not legal or medical advice. Laws and programs change; confirm details with the official source or a local attorney. Last reviewed {FACTS_REVIEWED}.
                </p>
              </section>

              {state.resources.length > 0 && (
                <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
                  <p className="text-sm uppercase tracking-wide text-primary font-medium">Support for the family</p>
                  <h2 className="font-serif text-3xl font-bold text-foreground mt-2">{state.name} family resources</h2>
                  <ul className="mt-6 grid gap-4 md:grid-cols-2">
                    {state.resources.map((resource) => (
                      <li key={resource.url} className="rounded-xl border border-border bg-background p-4">
                        <a href={resource.url} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-primary">
                          {resource.label}
                        </a>
                        <p className="mt-2 text-sm text-muted-foreground">{resource.description}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <ProcessSection compact />
              <FaqSection faqs={state.faqs} />

              <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground">Other states Matt serves</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {others.map((other) => (
                    <li key={other.slug}>
                      <Link to={`${INTERVENTION_HUB_PATH}/${other.slug}`} className="inline-block rounded-full border border-border px-3 py-1.5 text-sm text-foreground hover:border-primary hover:text-primary">
                        {other.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
            <aside>
              <div className="rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24">
                <TriangleAlert className="h-6 w-6 text-primary" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-bold text-foreground mt-3">Plan before the next crisis</h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  Book a private consultation with Freedom Interventions to talk through what is happening in your family and whether an intervention in {state.name} fits.
                </p>
                <BookingButton source={`${state.slug}_sidebar`} label="Book a consultation" size="default" className="w-full mt-5" />
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default function InterventionServices() {
  const { stateSlug } = useParams<{ stateSlug?: string }>();
  if (!stateSlug) return <HubPage />;
  const state = getWesternState(stateSlug);
  return state ? <StatePage state={state} /> : <NotFound />;
}
