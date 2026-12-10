import { Link } from "react-router-dom";
import { ArrowRight, HeartHandshake } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SEOHead from "@/components/seo/SEOHead";
import FAQJsonLd from "@/components/seo/FAQJsonLd";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import PersonJsonLd from "@/components/seo/PersonJsonLd";
import { Button } from "@/components/ui/button";
import { CrisisNote, FaqSection, SITE } from "@/components/locations/LocationParts";
import { FAMILY_HELP_HUB_PATH, INTERVENTION_HUB_PATH } from "@/data/westernInterventions";
import mattHeadshot from "@/assets/matt-brown-headshot.jpeg";

const PATH = "/help-for-parents";
const linkClass = "text-primary underline underline-offset-4";

const firstSteps = [
  { title: "Get the facts down on paper", body: "What is being used, how often, what has happened (money, police, overdoses, jobs) and what you have already tried. It turns panic into a picture you can act on." },
  { title: "Get on the same page as the other parent", body: "Disagreement between parents is the most common reason boundaries collapse. Agree on the next step even if you disagree on the big picture." },
  { title: "Stop the help that funds active use", body: "Cash, app transfers, open-ended rent and paying off debts created by use. Keep help that moves toward recovery." },
  { title: "Line up one treatment option", body: "An assessment appointment or a program with an intake date, so a \"yes\" can turn into action the same day." },
  { title: "Get support for yourself", body: "A parent group, a counselor or a family coach. Parents who have support hold boundaries longer and recover faster themselves." },
];

const decisions = [
  { label: "How to stop enabling an adult child with addiction", href: "/articles/how-to-stop-enabling-adult-child-addiction", description: "The 7-step plan, a quick self-check and what to say." },
  { label: "Should I pay rent for my adult child who uses drugs?", href: "/articles/paying-rent-for-addicted-adult-child", description: "A three-question test and a rent plan you can hold." },
  { label: "Should my addicted adult child live at home?", href: "/articles/should-i-let-addicted-adult-child-live-at-home", description: "When moving home helps and when it brings the addiction home." },
  { label: "Money and financial boundaries", href: "/articles/financial-boundaries-with-addicted-adult-child", description: "Phones, cars, debts and \"just this once\" requests." },
  { label: "My adult child refuses rehab", href: "/articles/when-adult-child-refuses-addiction-treatment", description: "How parents can use their real influence without empty threats." },
  { label: "When parents disagree about a child's addiction", href: "/articles/parents-disagree-about-childs-addiction", description: "Getting both parents behind one plan." },
  { label: "Responding to relapse without enabling", href: "/articles/respond-to-relapse-without-enabling", description: "What changes, and what does not, after a relapse." },
  { label: "Why good parents enable", href: "/articles/why-good-parents-enable", description: "Fear, guilt and love, and how to work with them." },
];

const supports = [
  {
    title: "Free parent and family groups",
    body: "Al-Anon (for families affected by drinking), Nar-Anon (drugs) and SMART Recovery Family & Friends meet in most cities and online. Many parents say the first meeting is the first time they felt understood.",
  },
  {
    title: "CRAFT-based approaches",
    body: "Community Reinforcement and Family Training (CRAFT) is a research-backed approach that teaches families to reward sober behavior, step back from use and invite treatment at the right moments. Many counselors and coaches use it.",
  },
  {
    title: "Family addiction coaching for parents",
    body: "Matt Brown coaches parents online: agreeing on a plan, deciding about money and housing, and holding the line when your son or daughter pushes back.",
  },
  {
    title: "A professional intervention",
    body: "When your adult child keeps refusing treatment or the risks keep rising, an interventionist prepares the family and leads a structured conversation. Matt travels in person across the U.S. and Western Canada.",
  },
];

const faqs = [
  {
    question: "Where can parents of addicts get help?",
    answer:
      "Parents can get help from free groups such as Al-Anon, Nar-Anon and SMART Recovery Family & Friends, from a counselor or family coach who uses an approach like CRAFT, and from a professional interventionist when an adult child keeps refusing treatment. In the U.S., the SAMHSA National Helpline (1-800-662-4357) is free and open 24/7.",
  },
  {
    question: "My son is addicted to drugs. What do I do first?",
    answer:
      "Check for immediate danger first and call 911 if there is any. Then write down what is happening, get on the same page with the other parent, stop help that funds active use such as cash, line up one treatment option, and find support for yourself. You do not need your son to agree before you start.",
  },
  {
    question: "How do I help my addicted adult child without enabling them?",
    answer:
      "Give help that goes toward recovery and is hard to turn into drugs or alcohol, such as rides to an assessment, paying a treatment provider directly or food rather than cash. Stop help that removes consequences, such as cash, open-ended rent or covering for them with work or family.",
  },
  {
    question: "Is there support for parents of adult children with addiction?",
    answer:
      "Yes. Al-Anon, Nar-Anon and SMART Recovery Family & Friends welcome parents, and many areas have parent-specific meetings. Family addiction coaching focuses specifically on the decisions parents face about money, housing and treatment refusal.",
  },
  {
    question: "What if my child is under 18?",
    answer:
      "Parents of minors have legal authority they lose once a child turns 18, including consenting to assessment and treatment. Start with your child's doctor or an adolescent substance use assessment. Some states, such as Pennsylvania, also let parents petition a court for treatment of a drug-dependent minor.",
  },
];

const HelpForParents = () => {
  const url = `${SITE}${PATH}`;
  const description =
    "Help for parents of an addicted son or daughter: first steps, the hardest decisions about money and housing, support groups, coaching and interventions.";
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title="Help for Parents of an Addicted Son or Daughter"
        description={description}
        canonicalUrl={url}
        keywords="parent addiction help, help for parents of addicts, support for parents of addicted adult children, my son is addicted to drugs what do I do, help for parents of drug addicts, parents of addicted adult children"
      />
      <FAQJsonLd faqs={faqs} />
      <PersonJsonLd imageUrl={`${SITE}${mattHeadshot}`} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Family addiction help", url: `${SITE}${FAMILY_HELP_HUB_PATH}` },
          { name: "Help for parents", url },
        ]}
      />
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 py-14 md:py-20 max-w-5xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-medium mb-6">
            <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            Parent addiction help
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            Help for parents of an addicted son or daughter
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl">
            When your child is addicted, every phone call can feel like an emergency and every decision like a test of your love. You can get help for yourself today, and you do not need your son or daughter to agree first. This page brings together the first steps, the hardest decisions parents face and the kinds of support that work.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button size="lg" asChild>
              <Link to="/family-addiction-coaching">Coaching for parents</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/helping-or-enabling">Am I helping or enabling?</Link>
            </Button>
          </div>
          <div className="mt-8 max-w-3xl"><CrisisNote /></div>
        </section>

        <section className="container mx-auto px-4 pb-14 max-w-5xl space-y-12">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground">My son or daughter is addicted. What do I do first?</h2>
            <ol className="mt-6 space-y-4">
              {firstSteps.map((step, index) => (
                <li key={step.title} className="grid gap-3 sm:grid-cols-[44px_1fr] rounded-2xl border border-border bg-card p-5">
                  <span className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold" aria-hidden="true">{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-foreground">{step.title}</h3>
                    <p className="mt-1 text-muted-foreground leading-relaxed">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground">The decisions parents get stuck on</h2>
            <p className="mt-3 text-muted-foreground max-w-3xl">
              Most parents of adult children with addiction face the same handful of decisions. Each guide below takes one of them.
            </p>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {decisions.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="block h-full rounded-xl border border-border bg-card p-5 hover:border-primary">
                    <span className="font-medium text-foreground">{item.label}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{item.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground">Help for you, the parent</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {supports.map((support) => (
                <div key={support.title} className="rounded-2xl border border-border bg-card p-6">
                  <h3 className="font-serif text-xl font-bold text-foreground">{support.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{support.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-muted-foreground">
              Looking for help close to home? See{" "}
              <Link to={FAMILY_HELP_HUB_PATH} className={linkClass}>family addiction help by city</Link> or{" "}
              <Link to={INTERVENTION_HUB_PATH} className={linkClass}>intervention services by state and province</Link>.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 md:p-8 grid gap-6 md:grid-cols-[96px_1fr] items-start">
            <img src={mattHeadshot} alt="Matt Brown, interventionist and family addiction coach" width={96} height={96} className="h-24 w-24 rounded-full object-cover" />
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground">Work with Matt Brown</h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Matt Brown has worked with families affected by addiction since 2004. Most of his coaching is with parents of adult sons and daughters, and he travels from Oregon for in-person interventions across the U.S. and Western Canada.
              </p>
              <Link to="/family-addiction-coaching" className="mt-4 inline-flex items-center gap-1 font-medium text-primary hover:underline">
                Family addiction coaching for parents <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <FaqSection faqs={faqs} />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HelpForParents;
