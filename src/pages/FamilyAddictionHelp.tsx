import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ArrowRight, HeartHandshake, MapPin, Phone, Users } from "lucide-react";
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
  getMetroPage,
  getWesternState,
  metroPages,
  type MetroPage,
} from "@/data/westernInterventions";
import {
  BookingButton,
  CrisisNote,
  FactList,
  FactsDisclaimer,
  FaqSection,
  HelplineList,
  ResourceList,
  SITE,
  ServiceJsonLd,
} from "@/components/locations/LocationParts";
import mattHeadshot from "@/assets/matt-brown-headshot.jpeg";

const linkClass = "text-primary underline underline-offset-4";

const groups: { key: MetroPage["group"]; title: string }[] = [
  { key: "west", title: "Western U.S." },
  { key: "canada", title: "Western Canada" },
  { key: "national", title: "Across the U.S." },
];

const helpTypes = [
  {
    title: "Free peer support for you",
    body: "Al-Anon, Nar-Anon and SMART Recovery Family & Friends meet in person and online in most cities. They help with your own stress, guilt and decisions, whether or not your loved one ever gets help.",
  },
  {
    title: "Clear information and tools",
    body: "Understanding enabling, boundaries and treatment options lowers panic. Start with the free helping-or-enabling check and the guides by relationship below.",
  },
  {
    title: "Family addiction coaching",
    body: "A coach helps the family agree on a plan, decide about money and housing, and hold boundaries when guilt or anger hits. Matt Brown's coaching is online, so it works wherever you live.",
  },
  {
    title: "A professional intervention",
    body: "When treatment keeps being refused or the danger is rising, an interventionist prepares the family and leads a structured conversation. Matt Brown travels in person across the U.S. and Western Canada.",
  },
  {
    title: "Treatment for your loved one",
    body: "In the U.S., the free SAMHSA National Helpline (1-800-662-4357) and FindTreatment.gov list licensed programs. In Canada, each province runs its own addiction line; the city and province pages below list them.",
  },
];

const situations = [
  { situation: "You are worn out, anxious or unsure what is normal anymore", help: "Peer support group plus the guides on enabling and boundaries" },
  { situation: "The family disagrees about money, rent or letting them live at home", help: "Family addiction coaching to agree on one plan" },
  { situation: "Your loved one keeps refusing treatment", help: "Coaching first; a professional intervention if refusal repeats" },
  { situation: "Overdoses, violence, suicidal talk or a medical emergency", help: "Call 911 (or 988 for a suicide crisis) first, then plan" },
];

const firstSteps = [
  "Write down what is actually happening: substances, safety risks, money and who is involved.",
  "Find one support for yourself this week, such as a meeting, a counselor or a coach.",
  "Agree with the other adults in the family on what you will stop paying for or covering.",
  "Choose one boundary you can hold and say it calmly, before the next crisis.",
  "Have a treatment option ready so a \"yes\" can happen the same day.",
];

const byRelationship = [
  { label: "Help for parents of an addicted son or daughter", href: "/help-for-parents" },
  { label: "Boundaries with an alcoholic or addicted spouse", href: "/articles/setting-boundaries-with-an-addicted-spouse" },
  { label: "Adult children of an addicted parent", href: "/articles/enabling-an-addicted-parent-adult-children-guide" },
  { label: "Boundaries with an addicted sibling", href: "/articles/setting-boundaries-with-an-addicted-sibling" },
  { label: "Grandparents raising grandchildren", href: "/articles/grandparents-raising-grandchildren-addiction" },
  { label: "What to do when someone refuses rehab", href: "/articles/what-to-do-when-someone-refuses-rehab" },
];

const hubFaqs = [
  {
    question: "Where can families of addicts get help?",
    answer:
      "Families can get help from free peer groups such as Al-Anon, Nar-Anon and SMART Recovery Family & Friends, from family addiction coaching, from a counselor who understands addiction, and from a professional interventionist when treatment keeps being refused. In the U.S., the SAMHSA National Helpline (1-800-662-4357) is free and open 24/7.",
  },
  {
    question: "Is there free help for families of addicts?",
    answer:
      "Yes. Al-Anon, Nar-Anon and SMART Recovery Family & Friends meetings are free, and most are available online. The SAMHSA National Helpline in the U.S. and the provincial addiction lines in Canada are free. This site's guides and the helping-or-enabling check are free too.",
  },
  {
    question: "How do I help a family member with addiction who won't get help?",
    answer:
      "Stop making refusal comfortable while keeping treatment visible: agree as a family on what you will stop paying for or covering, keep a specific treatment option ready, make one calm offer, and get support for yourself. If refusal keeps repeating or danger is rising, a professional intervention may help.",
  },
  {
    question: "Can families in Canada get help from Matt Brown?",
    answer:
      "Yes. Matt Brown's family coaching is online, and he travels in person for interventions to British Columbia, Alberta, Saskatchewan and Manitoba as well as across the United States.",
  },
  {
    question: "What does a family addiction coach do?",
    answer:
      "A family addiction coach helps parents, spouses and relatives decide what to say, what to stop paying for, which boundaries to set and when to consider treatment or an intervention. Coaching is educational and practical; it does not replace therapy or medical care.",
  },
];

const metroTitle = (metro: MetroPage) => `Family Addiction Help in ${metro.name}`;

const HubPage = () => {
  const url = `${SITE}${FAMILY_HELP_HUB_PATH}`;
  const description =
    "Family addiction help, explained: free support groups, coaching, interventions and treatment lines, plus local help in 28 U.S. and Canadian cities.";
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title="Family Addiction Help: Where to Start"
        description={description}
        canonicalUrl={url}
        keywords="family addiction help, help for families of addicts, addiction help for families, how to help a family member with addiction, family support addiction, family addiction help near me"
      />
      <FAQJsonLd faqs={hubFaqs} />
      <PersonJsonLd imageUrl={`${SITE}${mattHeadshot}`} />
      <BreadcrumbJsonLd items={[{ name: "Home", url: SITE }, { name: "Family addiction help", url }]} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Family addiction help by city",
            itemListElement: metroPages.map((metro, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: metroTitle(metro),
              url: `${SITE}${FAMILY_HELP_HUB_PATH}/${metro.slug}`,
            })),
          })}
        </script>
      </Helmet>
      <Header />
      <main className="family-guide-layout flex-1">
        <section className="container mx-auto px-4 py-14 md:py-20 max-w-5xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-medium mb-6">
            <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            Family addiction help
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            Family addiction help: where to start when someone you love is using
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl">
            Family addiction help is support for the people around someone with a drug or alcohol problem: parents, spouses, adult children, siblings and grandparents. You can get help whether or not your loved one is ready, and getting it usually changes what happens next.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button size="lg" asChild>
              <Link to="/family-addiction-coaching">Talk to a family addiction coach</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#near-you">Find help near you</a>
            </Button>
          </div>
          <div className="mt-8 max-w-3xl"><CrisisNote /></div>
        </section>

        <section className="container mx-auto px-4 pb-14 max-w-5xl space-y-12">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground">Five kinds of help for families</h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-2">
              {helpTypes.map((type, index) => (
                <li key={type.title} className="rounded-2xl border border-border bg-card p-6">
                  <span className="text-sm font-medium text-primary">{index + 1}</span>
                  <h3 className="font-serif text-xl font-bold text-foreground mt-1">{type.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{type.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground">Which help fits your family right now?</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm border border-border rounded-lg">
                <thead className="bg-muted/50">
                  <tr>
                    <th scope="col" className="p-3 font-semibold text-foreground">If this is your situation</th>
                    <th scope="col" className="p-3 font-semibold text-foreground">Start with</th>
                  </tr>
                </thead>
                <tbody>
                  {situations.map((row) => (
                    <tr key={row.situation} className="border-t border-border align-top">
                      <td className="p-3 text-muted-foreground">{row.situation}</td>
                      <td className="p-3 text-foreground">{row.help}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground">How to help a family member with addiction: first steps</h2>
            <ol className="mt-6 list-decimal pl-6 space-y-3 text-muted-foreground">
              {firstSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-4 text-muted-foreground">
              Not sure whether something you do is helping? Use the free{" "}
              <Link to="/helping-or-enabling" className={linkClass}>helping or enabling check</Link>.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground">Help by relationship</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {byRelationship.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-foreground hover:border-primary">
                    {item.label} <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div id="near-you" className="scroll-mt-24">
            <h2 className="font-serif text-3xl font-bold text-foreground">Family addiction help near you</h2>
            <p className="mt-3 text-muted-foreground max-w-3xl">
              Each city page lists local treatment access lines, crisis options and family support groups, with sources, plus how Matt Brown works with families there. State and province pages cover what local law allows families to do.
            </p>
            {groups.map((group) => (
              <div key={group.key} className="mt-8">
                <h3 className="font-serif text-xl font-bold text-foreground">{group.title}</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {metroPages
                    .filter((metro) => metro.group === group.key)
                    .map((metro) => (
                      <li key={metro.slug}>
                        <Link to={`${FAMILY_HELP_HUB_PATH}/${metro.slug}`} className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-foreground hover:border-primary">
                          <MapPin className="h-4 w-4 text-primary flex-shrink-0" aria-hidden="true" />
                          {metro.name}, {metro.regionAbbr}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
            <p className="mt-6 text-muted-foreground">
              Looking for a state or province instead? See{" "}
              <Link to={INTERVENTION_HUB_PATH} className={linkClass}>intervention services by state and province</Link>.
            </p>
          </div>

          <FaqSection faqs={hubFaqs} />
        </section>
      </main>
      <Footer />
    </div>
  );
};

const MetroDetail = ({ metro }: { metro: MetroPage }) => {
  const url = `${SITE}${FAMILY_HELP_HUB_PATH}/${metro.slug}`;
  const region = metro.regionSlug ? getWesternState(metro.regionSlug) : undefined;
  const nearby = metro.nearby.length ? ` and nearby ${metro.nearby.slice(0, 3).join(", ")}` : "";
  const travel =
    metro.group === "national"
      ? `Matt Brown, an interventionist based in Oregon, travels in person to families in ${metro.area}${nearby}, as he does across the U.S.`
      : `Matt Brown, an interventionist based in Oregon, travels in person to families in ${metro.area}${nearby}.`;
  const description = `Addiction help for families in ${metro.name}: local treatment access, crisis options and family support, plus coaching and in-person interventions.`;
  const faqs = [
    {
      question: `Does Matt Brown do addiction interventions in ${metro.name}?`,
      answer: `Yes. ${travel} Intervention requests are handled through Freedom Interventions, and family coaching is online, so families in ${metro.name} can start before deciding on an intervention.`,
    },
    {
      question: `Where can families in ${metro.name} get addiction help?`,
      answer: `Local options include ${metro.localFacts
        .slice(0, 3)
        .map((fact) => fact.title.charAt(0).toLowerCase() + fact.title.slice(1))
        .join("; ")}. Free family groups such as Al-Anon, Nar-Anon and SMART Recovery Family & Friends meet in person and online. In an emergency call 911, and call or text 988 for a suicide or mental health crisis.`,
    },
  ];
  const regionFacts = metro.regionFacts.length ? metro.regionFacts : region ? region.facts.slice(0, 1) : [];
  // Region-wide helplines live on the state/province page (linked above), so a
  // metro page only lists its own; a few regional resources fill in when the
  // metro has none, keeping sibling city pages from repeating each other.
  const helplines = metro.helplines;
  const regionIndex = metroPages.filter((other) => other.regionSlug === metro.regionSlug).findIndex((other) => other.slug === metro.slug);
  const regionResources = region?.resources ?? [];
  const resourceStart = regionResources.length > 3 ? (regionIndex * 3) % regionResources.length : 0;
  const resources = metro.resources.length ? metro.resources : regionResources.slice(resourceStart, resourceStart + 3);
  const sameRegion = metroPages.filter((other) => other.slug !== metro.slug && other.regionSlug === metro.regionSlug);
  const neighbors = [
    ...sameRegion,
    ...metroPages.filter((other) => other.group === metro.group && other.slug !== metro.slug && other.regionSlug !== metro.regionSlug),
  ].slice(0, 5);
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title={metroTitle(metro)}
        description={description}
        canonicalUrl={url}
        keywords={`family addiction help ${metro.name}, addiction help for families ${metro.name}, interventionist ${metro.name}, addiction intervention ${metro.name}, family addiction coaching ${metro.regionName}`}
      />
      <ServiceJsonLd
        name={`Family addiction coaching and in-person interventions in ${metro.name}`}
        url={url}
        description={description}
        areaServed={region ? [region] : []}
        extraAreas={[
          {
            "@type": "City",
            name: metro.name,
            address: { "@type": "PostalAddress", addressLocality: metro.name, addressRegion: metro.regionAbbr, addressCountry: metro.country },
          },
        ]}
        bookingContent={`metro_${metro.slug}`}
      />
      <FAQJsonLd faqs={faqs} />
      <PersonJsonLd imageUrl={`${SITE}${mattHeadshot}`} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Family addiction help", url: `${SITE}${FAMILY_HELP_HUB_PATH}` },
          { name: metro.name, url },
        ]}
      />
      <Header />
      <main className="family-guide-layout flex-1">
        <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-8 text-sm text-muted-foreground">
          <Link to={FAMILY_HELP_HUB_PATH} className="hover:text-primary">Family addiction help</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-foreground">{metro.name}</span>
        </nav>
        <section className="container mx-auto px-4 pt-8 pb-14">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-medium mb-6">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {metro.area}
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground leading-tight">
                Family addiction help and interventions in {metro.name}
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-3xl">
                If someone you love in {metro.area} is struggling with drugs or alcohol, you do not have to wait for them to be ready. This page gathers local treatment access, crisis options and family support, and explains how Matt Brown works with {metro.name} families.
              </p>
              <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <p className="text-sm uppercase tracking-wide text-primary font-medium">Direct answer</p>
                <h2 className="font-serif text-2xl font-bold text-foreground mt-2">{faqs[0].question}</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{faqs[0].answer}</p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <BookingButton source={`metro_${metro.slug}`} label="Book an intervention consultation" />
                <Button variant="outline" size="lg" asChild>
                  <Link to="/family-addiction-coaching">Family coaching (online)</Link>
                </Button>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <img src={mattHeadshot} alt="Matt Brown, professional interventionist" width={96} height={96} className="h-24 w-24 rounded-full object-cover" />
              <h2 className="font-serif text-2xl font-bold text-foreground mt-4">How Matt helps {metro.name} families</h2>
              <ul className="mt-4 space-y-3 text-muted-foreground">
                <li className="flex gap-3"><Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />Online family coaching for parents, spouses and relatives</li>
                <li className="flex gap-3"><MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />In-person interventions in {metro.area}</li>
                <li className="flex gap-3"><HeartHandshake className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />A plan for yes, and a plan for no</li>
              </ul>
              <div className="mt-6"><CrisisNote /></div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-14">
          <div className="max-w-4xl space-y-8">
            <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <p className="text-sm uppercase tracking-wide text-primary font-medium">Local help</p>
              <h2 className="font-serif text-3xl font-bold text-foreground mt-2">Addiction help in {metro.name}</h2>
              <FactList facts={metro.localFacts} />
              <FactsDisclaimer />
            </section>

            {regionFacts.length > 0 && (
              <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <p className="text-sm uppercase tracking-wide text-primary font-medium">{metro.regionName}</p>
                <h2 className="font-serif text-3xl font-bold text-foreground mt-2">What {metro.regionName} law and programs allow families to do</h2>
                <FactList facts={regionFacts} />
                {region && (
                  <Link to={`${INTERVENTION_HUB_PATH}/${region.slug}`} className="mt-6 inline-flex items-center gap-1 font-medium text-primary hover:underline">
                    Everything {region.name} families should know <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </section>
            )}

            {helplines.length > 0 && (
              <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <Phone className="h-6 w-6 text-primary" aria-hidden="true" />
                <h2 className="font-serif text-3xl font-bold text-foreground mt-2">{metro.regionName} helplines</h2>
                <HelplineList helplines={helplines} />
              </section>
            )}

            {resources.length > 0 && (
              <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <p className="text-sm uppercase tracking-wide text-primary font-medium">Support for the family</p>
                <h2 className="font-serif text-3xl font-bold text-foreground mt-2">Family support in {metro.name}</h2>
                <ResourceList resources={resources} />
              </section>
            )}

            <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h2 className="font-serif text-3xl font-bold text-foreground">Before you call anyone: three guides</h2>
              <ul className="mt-4 space-y-2">
                <li><Link to="/articles/how-to-stop-enabling-adult-child-addiction" className={linkClass}>How to stop enabling an adult child with addiction</Link></li>
                <li><Link to="/articles/what-to-do-when-someone-refuses-rehab" className={linkClass}>What to do when someone refuses rehab</Link></li>
                <li><Link to="/helping-or-enabling" className={linkClass}>Am I helping or enabling? A free check</Link></li>
              </ul>
            </section>

            <FaqSection faqs={faqs} />

            <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground">Family addiction help in other cities</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {neighbors.map((other) => (
                  <li key={other.slug}>
                    <Link to={`${FAMILY_HELP_HUB_PATH}/${other.slug}`} className="inline-block rounded-full border border-border px-3 py-1.5 text-sm text-foreground hover:border-primary hover:text-primary">
                      {other.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to={FAMILY_HELP_HUB_PATH} className="inline-block rounded-full border border-primary px-3 py-1.5 text-sm text-primary">
                    All cities
                  </Link>
                </li>
              </ul>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default function FamilyAddictionHelp() {
  const { metroSlug } = useParams<{ metroSlug?: string }>();
  if (!metroSlug) return <HubPage />;
  const metro = getMetroPage(metroSlug);
  return metro ? <MetroDetail metro={metro} /> : <NotFound />;
}
