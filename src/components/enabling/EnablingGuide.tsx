import { Link } from "react-router-dom";
import FAQJsonLd from "@/components/seo/FAQJsonLd";

/**
 * Long-form guide shown under the Helping or Enabling tool. This page is the
 * site's main page for "enabling" and "enabling an addicted loved one".
 */

const signs = [
  "You pay bills, fines or debts that exist because of drinking or drug use.",
  "You explain away missed work, missed holidays or police contact to other people.",
  "You give money you suspect will go to alcohol or drugs because saying no feels dangerous.",
  "You avoid naming what you see because the reaction is exhausting.",
  "Promises are accepted in place of action, again.",
  "Your own sleep, savings, marriage or health is being spent on keeping things calm.",
  "Your loved one comes to you first when there is a consequence to avoid.",
];

const comparisons = [
  { helping: "Driving them to a treatment assessment", enabling: "Giving cash \"for groceries\" during active use" },
  { helping: "Paying a treatment provider directly", enabling: "Paying a fine created by use, with nothing changing" },
  { helping: "Saying calmly what you have seen", enabling: "Calling their boss to say they are sick" },
  { helping: "Keeping a phone line open for sober conversations", enabling: "Answering every late-night crisis call with money" },
  { helping: "A short, written housing plan tied to recovery", enabling: "Open-ended rent while use continues at home" },
];

const steps = [
  { title: "Name the pattern", body: "Write down the specific things you do that remove consequences. Vague guilt is hard to change; a list is not." },
  { title: "Get the adults on the same page", body: "Agree with your partner or family on what will change. One person quietly paying undoes everyone else's boundary." },
  { title: "Start with one boundary you can hold", body: "\"No cash, for any reason\" is a common first step. Pick something you can carry out without their cooperation." },
  { title: "Say it once, calmly, before the next crisis", body: "Boundaries announced in the middle of a fight sound like threats. Said in advance, they sound like a plan." },
  { title: "Redirect help toward recovery", body: "Keep offering what moves toward treatment: rides, appointments, a family meeting, paying a provider directly." },
  { title: "Expect pushback and get support", body: "Anger and new emergencies are common at first. A family coach, Al-Anon, Nar-Anon or SMART Family & Friends helps you hold steady." },
];

const byRelationship = [
  { label: "How to stop enabling an adult child with addiction", href: "/articles/how-to-stop-enabling-adult-child-addiction" },
  { label: "Examples of boundaries with an alcoholic spouse", href: "/articles/setting-boundaries-with-an-addicted-spouse" },
  { label: "Enabling an addicted parent", href: "/articles/enabling-an-addicted-parent-adult-children-guide" },
  { label: "How to stop enabling an alcoholic", href: "/articles/how-to-stop-enabling-an-alcoholic" },
  { label: "How to stop enabling an addict: the complete guide", href: "/articles/how-to-stop-enabling-an-addict" },
  { label: "Should I pay rent for my adult child who uses drugs?", href: "/articles/paying-rent-for-addicted-adult-child" },
];

const enablingFaqs = [
  {
    question: "What does enabling mean in addiction?",
    answer:
      "Enabling means doing things, usually out of love or fear, that protect someone from the consequences of their drinking or drug use and make it easier for the addiction to continue. Paying bills created by use, covering for missed work and accepting repeated promises are common examples.",
  },
  {
    question: "How do I know if I am enabling an addicted loved one?",
    answer:
      "Ask what your help is protecting. If it repeatedly removes consequences, lowers accountability or keeps the same cycle going without any step toward recovery, it is probably enabling. If it moves your loved one toward treatment or keeps you and others safe, it is more likely helping.",
  },
  {
    question: "What is the difference between helping and enabling?",
    answer:
      "Helping supports recovery or safety and does something the person cannot yet do for themselves. Enabling does things they could do, or shields them from results that might motivate change. The same action, such as paying rent, can be either one depending on whether it is tied to recovery steps.",
  },
  {
    question: "Is enabling the same as codependency?",
    answer:
      "No. Enabling describes specific actions; codependency describes a broader pattern of putting another person's needs, moods and problems ahead of your own. Codependent people often enable, but you can enable without being codependent.",
  },
  {
    question: "Can I stop enabling without cutting off my loved one?",
    answer:
      "Yes. Stopping enabling changes the kind of help you give, not whether you love or stay in contact with someone. You can keep talking, keep offering treatment and keep showing up while you stop paying for or covering the addiction.",
  },
];

const EnablingGuide = () => (
  <section className="mt-16 space-y-12 no-print" aria-labelledby="enabling-guide-heading">
    <FAQJsonLd faqs={enablingFaqs} />
    <div className="space-y-4">
      <h2 id="enabling-guide-heading" className="text-2xl md:text-3xl font-bold text-foreground">
        What is enabling an addicted loved one?
      </h2>
      <p className="text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Enabling</strong> is any help that protects someone from the consequences
        of their drinking or drug use and makes it easier for the addiction to continue. It almost always starts with
        love: paying a bill so the lights stay on, calling in sick for a spouse, letting a son move home &ldquo;just
        for a few weeks.&rdquo; Over time those choices can become the structure the addiction depends on.
      </p>
      <p className="text-muted-foreground leading-relaxed">
        Enabling is not a character flaw, and stopping it does not mean giving up on someone. It means changing the
        kind of help you give so that it points toward recovery instead of away from it. The decision tool above tests
        one specific choice; the guide below covers the pattern as a whole. For a short definition, see the{" "}
        <Link to="/glossary/enabling" className="text-primary underline underline-offset-4">enabling glossary entry</Link>.
      </p>
    </div>

    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Signs you are enabling an addicted loved one</h2>
      <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
        {signs.map((sign) => (
          <li key={sign}>{sign}</li>
        ))}
      </ul>
      <p className="text-muted-foreground leading-relaxed">
        Two or three of these together usually mean some of your help is protecting the addiction. That is
        information, not a verdict on your love.
      </p>
    </div>

    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Enabling vs. helping: side-by-side examples</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border border-border rounded-lg">
          <thead className="bg-muted/50">
            <tr>
              <th scope="col" className="p-3 font-semibold text-foreground">Helping</th>
              <th scope="col" className="p-3 font-semibold text-foreground">Enabling</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((row) => (
              <tr key={row.helping} className="border-t border-border align-top">
                <td className="p-3 text-muted-foreground">{row.helping}</td>
                <td className="p-3 text-muted-foreground">{row.enabling}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-muted-foreground leading-relaxed">
        The test is the same every time: does this move toward recovery or safety, or does it make it easier for use to
        continue without cost? There is a longer explanation in{" "}
        <Link to="/articles/enabling-vs-helping-stop-enabling-support-real-recovery" className="text-primary underline underline-offset-4">
          enabling vs. helping in addiction
        </Link>
        .
      </p>
    </div>

    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Why loving families enable</h2>
      <p className="text-muted-foreground leading-relaxed">
        Most enabling is driven by fear (&ldquo;if I say no, they could die&rdquo;), guilt (&ldquo;I must have caused
        this&rdquo;) and exhaustion (&ldquo;paying is easier than another fight&rdquo;). Each rescue brings short-term
        relief, which is why the pattern is so hard to break. Parents of adult children, spouses who share money and a
        home, and adult children of addicted parents each face their own version of this pull.
      </p>
    </div>

    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">How to stop enabling an addicted loved one</h2>
      <ol className="list-decimal pl-6 space-y-3 text-muted-foreground">
        {steps.map((step) => (
          <li key={step.title}>
            <strong className="text-foreground">{step.title}.</strong> {step.body}
          </li>
        ))}
      </ol>
      <p className="text-muted-foreground leading-relaxed">
        If there is immediate danger, such as an overdose, suicidal talk or violence, call 911 (or 988 for a mental
        health or suicide crisis) before anything else.
      </p>
    </div>

    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Enabling guides by relationship</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {byRelationship.map((item) => (
          <li key={item.href}>
            <Link
              to={item.href}
              className="block rounded-lg border border-border bg-card p-4 text-foreground hover:border-primary transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground leading-relaxed">
        When the pattern is bigger than one decision, a plan helps.{" "}
        <Link to="/family-addiction-coaching" className="text-primary underline underline-offset-4">Family addiction coaching</Link>{" "}
        works with parents, spouses and families online, and Matt Brown travels for{" "}
        <Link to="/intervention-services" className="text-primary underline underline-offset-4">in-person interventions</Link>{" "}
        across the U.S. and Western Canada.
      </p>
    </div>

    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Common questions about enabling</h2>
      <div className="space-y-5">
        {enablingFaqs.map((faq) => (
          <div key={faq.question}>
            <h3 className="font-semibold text-foreground">{faq.question}</h3>
            <p className="mt-1 text-muted-foreground leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EnablingGuide;
