import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck, TriangleAlert } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SEOHead from "@/components/seo/SEOHead";
import FAQJsonLd from "@/components/seo/FAQJsonLd";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import PersonJsonLd from "@/components/seo/PersonJsonLd";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/NotFound";
import {
  FAMILY_HELP_HUB_PATH,
  INTERVENTION_HUB_PATH,
  getWesternState,
  hubFaqs,
  metroPages,
  nationalStates,
  serviceRegions,
  westernProvinces,
  westernStates,
  type WesternState,
} from "@/data/westernInterventions";
import {
  BookingButton,
  CrisisNote,
  FactList,
  FactsDisclaimer,
  FaqSection,
  HelplineList,
  PreparationLinks,
  ProcessSection,
  ResourceList,
  SITE,
  ServiceJsonLd,
} from "@/components/locations/LocationParts";
import mattHeadshot from "@/assets/matt-brown-headshot.jpeg";

const RegionGrid = ({ regions, label }: { regions: WesternState[]; label: (region: WesternState) => string }) => (
  <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {regions.map((region) => (
      <li key={region.slug}>
        <Link
          to={`${INTERVENTION_HUB_PATH}/${region.slug}`}
          className="block h-full rounded-xl border border-border bg-card p-5 hover:border-primary/50 transition-colors"
        >
          <span className="font-serif text-xl font-bold text-foreground">{region.name}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{region.metros.slice(0, 4).join(" · ")}</span>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
            {label(region)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

const HubPage = () => {
  const url = `${SITE}${INTERVENTION_HUB_PATH}`;
  const description =
    "Interventionist Matt Brown is based in Oregon and travels in person to families across the western U.S., Western Canada and major cities nationwide.";
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title="Addiction Intervention Services: U.S. & Western Canada"
        description={description}
        canonicalUrl={url}
        keywords="addiction interventionist, intervention services, professional interventionist Oregon, in-person addiction intervention, interventionist Western Canada, drug and alcohol intervention, family intervention"
      />
      <ServiceJsonLd
        name="In-person addiction intervention services in the United States and Western Canada"
        url={url}
        description={description}
        areaServed={serviceRegions}
        extraAreas={[{ "@type": "Country", name: "United States" }]}
        bookingContent="hub"
      />
      <FAQJsonLd faqs={[...hubFaqs]} />
      <PersonJsonLd imageUrl={`${SITE}${mattHeadshot}`} />
      <BreadcrumbJsonLd items={[{ name: "Home", url: SITE }, { name: "Intervention services", url }]} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Addiction intervention services by state and province",
            itemListElement: serviceRegions.map((region, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `Addiction intervention services in ${region.name}`,
              url: `${SITE}${INTERVENTION_HUB_PATH}/${region.slug}`,
            })),
          })}
        </script>
      </Helmet>
      <Header />
      <main className="family-guide-layout flex-1">
        <section className="container mx-auto px-4 py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-medium mb-6">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                U.S. and Western Canada intervention services
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                In-person addiction intervention services across the U.S. and Western Canada
              </h1>
              <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl">
                Matt Brown is a professional interventionist based in Oregon who has worked with families affected by addiction since 2004. He travels in person to families throughout the western United States, to British Columbia, Alberta, Saskatchewan and Manitoba, and to families in every other part of the U.S.
              </p>
              <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <p className="text-sm uppercase tracking-wide text-primary font-medium">Direct answer</p>
                <h2 className="font-serif text-2xl font-bold text-foreground mt-2">{hubFaqs[0].question}</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{hubFaqs[0].answer}</p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <BookingButton source="hub" label="Book an intervention consultation" />
                <Button variant="outline" size="lg" asChild>
                  <a href="#states">Find your state or province</a>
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
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Western states</h2>
            <p className="mt-3 text-muted-foreground max-w-3xl">
              Each state page covers the local facts families ask about before an intervention, such as whether a court can order treatment for addiction, state help lines and naloxone access.
            </p>
            <RegionGrid regions={westernStates} label={(state) => `Intervention services in ${state.name}`} />

            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-14">Western Canada</h2>
            <p className="mt-3 text-muted-foreground max-w-3xl">
              Each province page explains what provincial law allows families to do, including Alberta's and Saskatchewan's new compassionate intervention laws, plus helplines and family supports.
            </p>
            <RegionGrid regions={westernProvinces} label={(province) => `Interventions in ${province.name}`} />

            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-14">Across the U.S.</h2>
            <p className="mt-3 text-muted-foreground max-w-3xl">
              Matt also travels to families anywhere else in the U.S. These state pages cover states where families most often ask about court-ordered treatment, such as Florida's Marchman Act and Massachusetts' Section 35.
            </p>
            <RegionGrid regions={nationalStates} label={(state) => `Interventions in ${state.name}`} />

            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-14">Major cities</h2>
            <p className="mt-3 text-muted-foreground max-w-3xl">
              City pages list local treatment access lines, crisis options and family support.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {metroPages.map((metro) => (
                <li key={metro.slug}>
                  <Link
                    to={`${FAMILY_HELP_HUB_PATH}/${metro.slug}`}
                    className="inline-block rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground hover:border-primary hover:text-primary"
                  >
                    {metro.name}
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
  const regionWord = state.country === "CA" ? "province" : "state";
  const title = `Addiction Intervention Services in ${state.name}`;
  const description =
    state.slug === "oregon"
      ? `Oregon-based interventionist Matt Brown meets families in person in Portland, Salem, Eugene, Bend and statewide. What Oregon families should know first.`
      : `Interventionist Matt Brown travels from Oregon to families in ${state.name}, including ${state.metros[0]} and ${state.metros[1]}. What ${state.name} families should know first.`;
  const others = serviceRegions.filter((other) => other.slug !== state.slug);
  const cities = metroPages.filter((metro) => metro.regionSlug === state.slug);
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
      <main className="family-guide-layout flex-1">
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
                <BookingButton source={state.slug} label="Book an intervention consultation" />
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
                <FactList facts={state.facts} />
                <FactsDisclaimer />
              </section>

              {state.helplines && state.helplines.length > 0 && (
                <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
                  <Phone className="h-6 w-6 text-primary" aria-hidden="true" />
                  <h2 className="font-serif text-3xl font-bold text-foreground mt-2">{state.name} helplines</h2>
                  <HelplineList helplines={state.helplines} />
                </section>
              )}

              {state.resources.length > 0 && (
                <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
                  <p className="text-sm uppercase tracking-wide text-primary font-medium">Support for the family</p>
                  <h2 className="font-serif text-3xl font-bold text-foreground mt-2">{state.name} family resources</h2>
                  <ResourceList resources={state.resources} />
                </section>
              )}

              {cities.length > 0 && (
                <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
                  <h2 className="font-serif text-2xl font-bold text-foreground">Local help in {state.name} cities</h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {cities.map((city) => (
                      <li key={city.slug}>
                        <Link to={`${FAMILY_HELP_HUB_PATH}/${city.slug}`} className="block rounded-xl border border-border bg-background p-4 hover:border-primary/50">
                          <span className="font-medium text-foreground">Family addiction help in {city.name}</span>
                          <span className="mt-1 block text-sm text-muted-foreground">Local treatment access, crisis options and family support</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <ProcessSection compact />
              <FaqSection faqs={state.faqs} />

              <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground">Other states and provinces Matt serves</h2>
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
                  Book a private consultation with Freedom Interventions to talk through what is happening in your family and whether an intervention in your {regionWord} fits.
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
