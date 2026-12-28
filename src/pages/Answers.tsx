import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, ExternalLink, HelpCircle, Library, Scale, Search, ShieldAlert } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SEOHead from "@/components/seo/SEOHead";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import FAQJsonLd from "@/components/seo/FAQJsonLd";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import AnswerQuestionIntake from "@/components/AnswerQuestionIntake";
import { aeoAnswers, answerDetailPath, comparisonAnswers } from "@/data/aeoAnswers";
import { withOwnedUtm } from "@/lib/ownedLinks";

const answerFaqs = aeoAnswers.slice(0, 8).map((answer) => ({
  question: answer.question,
  answer: answer.shortAnswer,
}));

const categories = Array.from(new Set(aeoAnswers.map((answer) => answer.category)));

const termsFor = (text: string) => text.toLowerCase()
  .replace(/[’']/g, '')
  .replace(/\b(son|sons|daughter|daughters|children|young adults?)\b/g, 'child')
  .replace(/\b(husband|wife|partner)\b/g, 'spouse')
  .replace(/\b(alcoholism|alcoholic|drinks|drinking)\b/g, 'alcohol')
  .replace(/\b(rehab|rehabilitation)\b/g, 'treatment')
  .replace(/\b(refuses|refusal|refusing)\b/g, 'refuse')
  .replace(/\bboundaries\b/g, 'boundary')
  .replace(/\b(pays|paying)\b/g, 'pay')
  .split(/[^a-z0-9]+/)
  .filter(term => term && !/^(my|what|can|should|we|i|a|an|do|does|how|the|to|with|is|for|our|if|their|his|her|at|am|in)$/.test(term));

const moneyPathMap = [
  {
    stage: "1",
    title: "No More Enabling",
    description: "Start with the situation you’re facing, from requests for money to a boundary that keeps getting crossed.",
    href: "/start-here",
    cta: "Choose a path",
    internal: true,
  },
  {
    stage: "2",
    title: "Sober Helpline",
    description: "Explore questions about family support, group meetings and private coaching.",
    href: withOwnedUtm("https://soberhelpline.com/family-addiction-answers", {
      medium: "answer_library",
      content: "money_path_map",
    }),
    cta: "Open live support",
    internal: false,
  },
  {
    stage: "3",
    title: "Freedom Interventions",
    description: "If you’re considering an intervention, review the questions about readiness with your family.",
    href: withOwnedUtm("https://freedominterventions.com/intervention-readiness", {
      medium: "answer_library",
      content: "money_path_map",
    }),
    cta: "Check intervention fit",
    internal: false,
  },
];

export default function Answers() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const searchableCategories = useMemo(() => ["All", ...categories], []);
  const filteredAnswers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const terms = termsFor(normalizedQuery);

    return aeoAnswers.filter((answer) => {
      const matchesCategory = activeCategory === "All" || answer.category === activeCategory;
      const searchableText = [
        answer.question,
        answer.shortAnswer,
        answer.category,
        answer.nextStep,
        answer.concern,
        answer.whenToGetHelp,
        ...(answer.tags || []),
        ...(answer.whatToDo || []),
      ].filter(Boolean).join(" ").toLowerCase();
      const topics = new Set(termsFor(searchableText));
      const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery) ||
        (terms.length > 0 && terms.every(term => topics.has(term)));

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title="Family Addiction Answers"
        description="Short, direct answers for families asking about enabling, boundaries, treatment refusal, adult child addiction, alcohol, relapse, coaching, and intervention."
        canonicalUrl="https://nomoreenabling.com/answers"
        keywords="family addiction answers, enabling questions, addiction boundaries answers, treatment refusal answers"
      />
      <FAQJsonLd faqs={answerFaqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://nomoreenabling.com" },
          { name: "Answers", url: "https://nomoreenabling.com/answers" },
        ]}
      />
      <Header />

      <main className="flex-1">
        <section className="border-b border-border bg-secondary/20">
          <div className="container mx-auto px-4 py-12 md:py-16">
            <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-center">
              <div>
                <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                  <HelpCircle className="h-4 w-4" />
                  Family Addiction Answers
                </span>
                <h1 className="max-w-4xl font-serif text-4xl font-bold leading-tight text-foreground md:text-5xl">
                  Short answers for families who need the next right step.
                </h1>
                <p className="mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
                  Should I pay my adult child’s rent? What can I say when my spouse refuses help? Pick the question closest to what’s happening at home. Each answer includes a step you can take.
                </p>
                <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row [&>a]:h-auto [&>a]:min-h-11 [&>a]:whitespace-normal [&>a]:py-3 [&>a]:text-center">
                  <Button asChild size="lg">
                    <Link to="/family-situation-assessment">
                      Take the family assessment
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link to="/enabling-answer-center">Open enabling answer center</Link>
                  </Button>
                </div>
              </div>

              <Card className="border-primary/20">
                <CardContent className="p-6">
                  <ShieldAlert className="h-8 w-8 text-primary" />
                  <h2 className="mt-4 font-serif text-xl font-bold text-foreground">Safety note</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    If someone is in immediate danger, is overdosing, is suicidal, or may be in dangerous withdrawal, call emergency services or a local crisis resource first.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-background">
          <div className="container mx-auto px-4 py-10">
            <Link
              to="/two-households"
              className="mb-6 block rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 md:p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">Two households</p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-foreground">The other house is running a different plan.</h2>
              <p className="mt-2 max-w-3xl text-muted-foreground">
                You held the line. They paid the rent, handed over the keys, or said “just this weekend.” Money, housing, and contact have to be the same line in both kitchens.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Open the two-households page
                <ArrowRight className="h-4 w-4" />
              </p>
            </Link>
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8">
              <div className="mb-6 max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">Family support options</p>
                <h2 className="mt-2 font-serif text-3xl font-bold text-foreground">
                  What kind of help are you looking for?
                </h2>
                <p className="mt-3 text-muted-foreground">
                  You can start with a guide, learn about family support or explore what an intervention involves. Choose the option that fits your family today.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {moneyPathMap.map((step) => {
                  const content = (
                    <>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                        {step.stage}
                      </span>
                      <h3 className="mt-4 font-serif text-xl font-bold text-foreground">{step.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                      <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                        {step.cta}
                        {step.internal ? <ArrowRight className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                      </p>
                    </>
                  );

                  return step.internal ? (
                    <Link key={step.title} to={step.href} className="rounded-2xl border border-border bg-background p-5 transition-colors hover:border-primary/40">
                      {content}
                    </Link>
                  ) : (
                    <a key={step.title} href={step.href} target="_blank" rel="noreferrer" className="rounded-2xl border border-border bg-background p-5 transition-colors hover:border-primary/40">
                      {content}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-10">
          <div className="rounded-2xl border border-border bg-card p-4">
            <label htmlFor="nme-answer-search" className="text-sm font-semibold text-foreground">
              Search family questions
            </label>
            <div className="mt-3 flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                id="nme-answer-search"
                disabled={import.meta.env.SSR}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search enabling, money, adult child, treatment refusal, spouse, relapse..."
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {searchableCategories.map((category) => (
                <button
                  key={category}
                  disabled={import.meta.env.SSR}
                  aria-pressed={activeCategory === category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-primary"
                  }`}
              >
                {category}
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              <span role="status">{filteredAnswers.length} {filteredAnswers.length === 1 ? 'answer' : 'answers'}</span>
              {(query || activeCategory !== 'All') && (
                <button type="button" className="min-h-11 underline" onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                  document.getElementById('nme-answer-search')?.focus();
                }}>Clear filters</button>
              )}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-12">
          <div className="grid gap-4 md:grid-cols-2">
            {filteredAnswers.length === 0 ? (
              <article className="rounded-2xl border border-border bg-card p-6 md:col-span-2">
                <h2 className="font-serif text-2xl font-bold text-foreground">No exact match yet</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Try a shorter phrase like money, boundary, spouse, adult child, refusal, or relapse.
                </p>
              </article>
            ) : filteredAnswers.map((answer) => (
              <article
                key={answer.id}
                id={answer.id}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">{answer.category}</p>
                <h2 className="font-serif text-2xl font-bold text-foreground">{answer.question}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{answer.shortAnswer}</p>
                <div className="mt-5 rounded-xl bg-secondary/40 p-4">
                  <p className="text-sm font-semibold text-foreground">Next step</p>
                  <p className="mt-1 text-sm text-muted-foreground">{answer.nextStep}</p>
                </div>
                <Link to={answerDetailPath(answer)} aria-label={`Read the full answer: ${answer.question}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary">
                  Read the full answer
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <div className="mb-8 max-w-3xl">
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
                <Scale className="h-4 w-4" />
                Compare your options
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-foreground md:text-4xl">
                What’s the difference?
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {comparisonAnswers.map((comparison) => (
                <Card key={comparison.title}>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-2xl font-bold text-foreground">{comparison.title}</h3>
                    <p className="mt-3 text-muted-foreground">{comparison.plainAnswer}</p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-border bg-background p-4">
                        <p className="font-semibold text-foreground">{comparison.leftLabel}</p>
                        <p className="mt-2 text-sm text-muted-foreground">{comparison.leftDefinition}</p>
                      </div>
                      <div className="rounded-xl border border-border bg-background p-4">
                        <p className="font-semibold text-foreground">{comparison.rightLabel}</p>
                        <p className="mt-2 text-sm text-muted-foreground">{comparison.rightDefinition}</p>
                      </div>
                    </div>
                    <Link to={comparison.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Open comparison
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12">
          <div className="mb-8">
            <AnswerQuestionIntake source="answers-library-question-intake" contextPath="/answers" />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <Library className="h-8 w-8 text-primary" />
                <h2 className="mt-4 font-serif text-2xl font-bold text-foreground">Glossary</h2>
                <p className="mt-3 text-sm text-muted-foreground">Plain-language definitions for enabling, boundaries, codependency, treatment refusal, and recovery support.</p>
                <Link to="/glossary" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Open glossary
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <BookOpen className="h-8 w-8 text-primary" />
                <h2 className="mt-4 font-serif text-2xl font-bold text-foreground">Guided hubs</h2>
                <p className="mt-3 text-sm text-muted-foreground">Read by pattern instead of one article at a time: money, refusal, boundaries, adult child addiction, and more.</p>
                <Link to="/topic-hubs" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Browse hubs
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <CheckCircle2 className="h-8 w-8 text-primary" />
                <h2 className="mt-4 font-serif text-2xl font-bold text-foreground">Private guidance</h2>
                <p className="mt-3 text-sm text-muted-foreground">Have a question specific to your family? Explore a private consultation.</p>
                <Link to="/family-addiction-consultation" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Request guidance
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
