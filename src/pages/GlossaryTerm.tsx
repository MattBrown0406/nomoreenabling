import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Library } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SEOHead from "@/components/seo/SEOHead";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import DefinedTermJsonLd from "@/components/seo/DefinedTermJsonLd";
import FAQJsonLd from "@/components/seo/FAQJsonLd";
import { Button } from "@/components/ui/button";
import { glossaryTerms } from "@/data/aeoAnswers";

export default function GlossaryTerm() {
  const { termSlug } = useParams<{ termSlug: string }>();
  const term = glossaryTerms.find((item) => item.slug === termSlug);

  if (!term) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="container mx-auto flex-1 px-4 py-20 text-center">
          <h1 className="font-serif text-4xl font-bold text-foreground">Glossary term not found</h1>
          <Button asChild className="mt-6" variant="outline">
            <Link to="/glossary">
              <ArrowLeft className="h-4 w-4" />
              Back to glossary
            </Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const canonicalUrl = `https://nomoreenabling.com/glossary/${term.slug}`;
  const relatedTerms = (term.relatedTerms ?? [])
    .map((slug) => glossaryTerms.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title={
          term.slug === "enabling"
            ? "Enabling Meaning & Definition for Addiction Families"
            : `${term.term} Definition for Addiction Families`
        }
        description={
          term.slug === "enabling"
            ? "What does enabling mean in addiction? Learn the plain definition, common family patterns, and the next step to stop rescuing without abandoning your loved one."
            : `${term.term}: ${term.plainDefinition} Learn what the family should do next.`
        }
        canonicalUrl={canonicalUrl}
        keywords={
          term.slug === "enabling"
            ? "enabling, enabling meaning, enabling definition, define enabling, addiction family glossary"
            : `${term.term}, ${term.term} definition, addiction family glossary`
        }
      />
      <DefinedTermJsonLd term={term} />
      {term.faqs && term.faqs.length > 0 && <FAQJsonLd faqs={term.faqs} />}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://nomoreenabling.com" },
          { name: "Glossary", url: "https://nomoreenabling.com/glossary" },
          { name: term.term, url: canonicalUrl },
        ]}
      />
      <Header />

      <main className="flex-1">
        <section className="border-b border-border bg-secondary/20">
          <div className="container mx-auto px-4 py-12 md:py-16">
            <Link to="/glossary" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
              <ArrowLeft className="h-4 w-4" />
              Back to glossary
            </Link>
            <span className="mb-6 flex w-fit items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Library className="h-4 w-4" />
              Addiction family glossary
            </span>
            <h1 className="max-w-4xl font-serif text-4xl font-bold leading-tight text-foreground md:text-5xl">
              {term.slug === "enabling" ? "What does enabling mean in addiction?" : `What is ${term.term.toLowerCase()}?`}
            </h1>
            <p className="mt-6 max-w-3xl text-xl text-foreground">{term.plainDefinition}</p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12">
          <div className="mx-auto max-w-4xl">
            <article className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">Plain answer</p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{term.expandedAnswer}</p>
            </article>
            {term.examples && term.examples.length > 0 && (
              <section className="mt-8 rounded-2xl border border-border bg-card p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground">What {term.term.toLowerCase()} looks like in a family</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
                  {term.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
              </section>
            )}
            {term.notThis && (
              <section className="mt-8 rounded-2xl border border-border bg-card p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground">What {term.term.toLowerCase()} is not</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{term.notThis}</p>
              </section>
            )}
            {term.instead && term.instead.length > 0 && (
              <section className="mt-8 rounded-2xl border border-border bg-card p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  {term.slug === "crisis-support" ? "What to do in a crisis" : "What families can do"}
                </h2>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-muted-foreground">
                  {term.instead.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>
            )}
            {term.faqs && term.faqs.length > 0 && (
              <section className="mt-8 rounded-2xl border border-border bg-card p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground">Common questions</h2>
                <div className="mt-4 grid gap-4">
                  {term.faqs.map((faq) => (
                    <div key={faq.question} className="rounded-xl bg-secondary/40 p-4">
                      <h3 className="font-semibold text-foreground">{faq.question}</h3>
                      <p className="mt-2 text-muted-foreground">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {term.slug === "enabling" && (
              <section aria-labelledby="enabling-examples-heading" className="mt-8 rounded-2xl border border-border bg-card p-6 md:p-8">
                <h2 id="enabling-examples-heading" className="font-serif text-2xl font-bold text-foreground">
                  See this pattern in real decisions
                </h2>
                <ul className="mt-4 list-disc space-y-3 pl-5">
                  <li>
                    <Link to="/articles/paying-rent-for-addicted-adult-child" className="text-primary underline underline-offset-4 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                      Paying rent for an addicted adult child
                    </Link>
                  </li>
                  <li>
                    <Link to="/articles/should-i-give-money-to-someone-with-addiction" className="text-primary underline underline-offset-4 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                      Should I give money to someone with addiction?
                    </Link>
                  </li>
                </ul>
              </section>
            )}

            <section className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">What to do next</p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-foreground">Turn the definition into one clear family action</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {term.slug === "enabling"
                  ? "If enabling describes what is happening at home, do not stop at the definition. The next move is to choose one action the family can hold: check the pattern, request family addiction coaching, attend live Monday family support, or use Family Bridge when the family needs shared structure after treatment, relapse concerns, or a new boundary plan."
                  : "If this term describes what is happening at home, do not stop at the definition. Use the related guidance below to choose the next step: check the pattern, get family coaching, attend live family support, or use Family Bridge when the family needs shared structure after treatment, relapse concerns, or a new boundary plan."}
              </p>
            </section>

            <section className="mt-8 rounded-2xl border border-border bg-card p-6 md:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground">Related guidance</h2>
              {relatedTerms.length > 0 && (
                <p className="mt-3 text-sm text-muted-foreground">
                  Related terms:{" "}
                  {relatedTerms.map((related, index) => (
                    <span key={related.slug}>
                      {index > 0 && ", "}
                      <Link to={`/glossary/${related.slug}`} className="text-primary underline-offset-2 hover:underline">
                        {related.term}
                      </Link>
                    </span>
                  ))}
                </p>
              )}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {term.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="rounded-xl border border-border bg-background p-4 font-medium text-foreground hover:border-primary/40"
                  >
                    {link.label}
                    <ArrowRight className="mt-3 h-4 w-4 text-primary" />
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
