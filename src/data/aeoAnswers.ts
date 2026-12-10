interface AeoArticleSource {
  title: string;
  excerpt: string;
  categories: string[];
}

interface CommercialHowToSource {
  process: Array<{
    title: string;
    body: string;
  }>;
}

export interface AeoAnswer {
  id: string;
  question: string;
  useQuestionAsTitle?: boolean;
  resourceContext?: { title: string; description: string };
  shortAnswer: string;
  datePublished: string;
  category: string;
  href: string;
  nextStep: string;
  tags: string[];
  concern?: string;
  whatToDo?: string[];
  whenToGetHelp?: string;
  revenuePath?: "support" | "coaching" | "intervention" | "assessment";
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  primaryCtaDescription?: string;
}

export interface GlossaryTerm {
  slug: string;
  term: string;
  plainDefinition: string;
  expandedAnswer: string;
  /** Concrete family examples ("What it looks like"). */
  examples?: string[];
  /** The common confusion ("What it is not"). */
  notThis?: string;
  /** Practical next steps ("What to do instead"). */
  instead?: string[];
  faqs?: { question: string; answer: string }[];
  /** Slugs of related glossary terms. */
  relatedTerms?: string[];
  relatedLinks: { label: string; href: string }[];
}

export interface ComparisonAnswer {
  title: string;
  plainAnswer: string;
  leftLabel: string;
  leftDefinition: string;
  rightLabel: string;
  rightDefinition: string;
  href: string;
}

export const aeoAnswers: AeoAnswer[] = [
  {
    id: "helping-or-enabling",
    datePublished: "2026-05-09",
    question: "How do I know if I am helping or enabling?",
    shortAnswer: "Helping supports responsibility, truth, treatment, and repair. Enabling protects addiction from consequences, usually through money, excuses, housing, secrecy, or emotional rescue.",
    category: "Enabling",
    href: "/helping-or-enabling",
    nextStep: "Use the Helping or Enabling tool before the next rescue decision.",
    tags: ["enabling", "helping", "boundaries", "codependency"],
    concern: "The family is trying to decide whether a specific action is love or rescue.",
    whatToDo: [
      "Ask whether the help increases responsibility or removes it.",
      "Separate emotional support from money, housing, secrecy, or cleanup.",
      "Offer support that points toward treatment, honesty, and repair.",
    ],
    whenToGetHelp: "If the same rescue decision keeps repeating, the family may need coaching before the next crisis resets the pattern.",
    revenuePath: "assessment",
  },
  {
    id: "stop-enabling-without-abandoning",
    datePublished: "2026-05-09",
    question: "How do I stop enabling without abandoning someone I love?",
    shortAnswer: "Stop doing what protects the addiction, but stay available for recovery-supporting action. The goal is not less love. The goal is cleaner support.",
    category: "Enabling",
    href: "/articles/letting-go-without-abandoning-enabling",
    nextStep: "Name what support remains available and what rescue ends.",
    tags: ["enabling", "abandonment", "support", "family"],
    concern: "The family is afraid that stopping rescue means stopping love.",
    revenuePath: "support",
  },
  {
    id: "first-boundary",
    datePublished: "2026-05-09",
    question: "What is the first boundary a family should set?",
    shortAnswer: "Start with the behavior that is costing the most safety, honesty, money, or stability. A boundary should define what you will do if the behavior continues.",
    category: "Boundaries",
    href: "/family-support-guide",
    nextStep: "Write one boundary that you can actually hold under pressure.",
    tags: ["boundaries", "family dynamics", "safety"],
    concern: "The family knows something has to change but is not sure where to begin.",
    revenuePath: "support",
  },
  {
    id: "boundary-broken",
    datePublished: "2026-05-09",
    question: "What should I do when an addicted loved one breaks a boundary?",
    shortAnswer: "Do not renegotiate the boundary in the heat of the moment. Follow through calmly, document the pattern, and review whether the boundary was specific enough to hold.",
    category: "Boundaries",
    href: "/articles/what-to-do-when-addicted-loved-one-breaks-boundaries",
    nextStep: "Decide the consequence before the next conversation.",
    tags: ["boundaries", "consequences", "enabling"],
    concern: "A boundary was set, but the follow-through is becoming the hard part.",
    revenuePath: "coaching",
  },
  {
    id: "money-help",
    useQuestionAsTitle: true,
    datePublished: "2026-05-09",
    question: "Should I give money to someone with addiction?",
    shortAnswer: "Money becomes enabling when it removes consequences, funds instability, or keeps the person from facing the reality of the addiction. Recovery-supporting help should be specific, transparent, and tied to treatment or safety.",
    category: "Financial enabling",
    href: "/articles/should-i-give-money-to-someone-with-addiction",
    nextStep: "Pause the payment and decide whether it supports recovery or protects the addiction.",
    tags: ["money", "financial", "adult child", "enabling"],
    concern: "The next payment may quiet the crisis while keeping the addiction system intact.",
    revenuePath: "assessment",
  },
  {
    id: "pay-rent",
    useQuestionAsTitle: true,
    datePublished: "2026-05-09",
    question: "Should I pay rent for my addicted adult child?",
    shortAnswer: "Paying rent may be enabling when it preserves active addiction without treatment, accountability, or a recovery plan. Housing support needs clear conditions and safety limits.",
    category: "Adult child addiction",
    href: "/articles/paying-rent-for-addicted-adult-child",
    nextStep: "Review the parent path before another housing decision.",
    tags: ["rent", "adult child", "money", "housing"],
    concern: "Before promising next month’s rent, ask what you can afford, what your adult child is counting on, and when you will revisit the arrangement.",
    resourceContext: {
      title: "If alcohol is part of the picture",
      description: "NIAAA explains alcohol use disorder and its treatment. It does not recommend paying or withholding rent. The questions above are for planning a family conversation, not a medical rule about housing.",
    },
    revenuePath: "coaching",
  },
  {
    id: "adult-child-home",
    datePublished: "2026-05-09",
    question: "Should I let my addicted adult child live at home?",
    shortAnswer: "The question is not only whether they can live at home. The question is what conditions protect safety, recovery, children, money, and the rest of the family.",
    category: "Adult child addiction",
    href: "/articles/should-i-let-addicted-adult-child-live-at-home",
    nextStep: "Clarify home rules before the move-in or return conversation.",
    tags: ["adult child", "housing", "boundaries", "safety"],
    concern: "The family is trying to protect love, safety, money, and the home at the same time.",
    revenuePath: "coaching",
  },
  {
    id: "refuses-treatment",
    datePublished: "2026-05-09",
    question: "What should I do when someone refuses addiction treatment?",
    shortAnswer: "Stop making the entire plan depend on their yes. The family can align, change rescue patterns, prepare options, and decide whether coaching or intervention guidance is needed.",
    category: "Treatment refusal",
    href: "/articles/what-to-do-when-someone-refuses-rehab",
    nextStep: "Use the six-step refusal guide, then decide between coaching and intervention help.",
    tags: ["refuses", "treatment", "intervention", "coaching"],
    concern: "The family is waiting for a yes that may not come without a different structure.",
    revenuePath: "intervention",
  },
  {
    id: "intervention-needed",
    datePublished: "2026-05-09",
    question: "When is an addiction intervention necessary?",
    shortAnswer: "Intervention may be appropriate when treatment is repeatedly refused, consequences are escalating, safety risk is rising, or the family cannot stay aligned without professional structure.",
    category: "Intervention",
    href: "/intervention-help",
    nextStep: "Check the intervention help page if refusal and risk are escalating.",
    tags: ["intervention", "refusal", "safety", "treatment"],
    concern: "The family may be past ordinary conversations and into structured help.",
    revenuePath: "intervention",
  },
  {
    id: "alcohol-minimized",
    datePublished: "2026-05-09",
    question: "What if my loved one says their drinking is normal?",
    shortAnswer: "Do not debate the label. Name the impact on safety, trust, parenting, work, money, driving, and emotional stability. Functioning does not erase harm.",
    category: "Alcohol",
    href: "/alcohol-intervention-help",
    nextStep: "Use the alcohol intervention page when drinking is minimized and treatment is refused.",
    tags: ["alcohol", "alcoholic", "minimization", "intervention"],
    concern: "Alcohol is being normalized while the impact is getting harder to ignore.",
    revenuePath: "intervention",
  },
  {
    id: "spouse-addiction",
    useQuestionAsTitle: true,
    datePublished: "2026-05-09",
    question: "How do I set boundaries with an addicted spouse?",
    shortAnswer: "Spouse boundaries must protect safety, money, children, emotional stability, and truth. A boundary is what you will do if the pattern continues, not a threat to control your partner.",
    category: "Spouse addiction",
    href: "/articles/setting-boundaries-with-an-addicted-spouse",
    nextStep: "Use the spouse boundary examples and scripts before the next confrontation.",
    tags: ["spouse", "partner", "boundaries", "children"],
    resourceContext: {
      title: "If your concern is about drinking",
      description: "NIAAA explains alcohol use disorder. The boundary examples on this page are practical guidance, not NIAAA recommendations about your relationship.",
    },
    concern: "The addiction is affecting partnership, parenting, money, trust, and emotional safety.",
    revenuePath: "coaching",
  },
  {
    id: "relapse-response",
    datePublished: "2026-05-09",
    question: "How should a family respond to relapse without enabling?",
    shortAnswer: "Respond to relapse with safety, honesty, and structure. Do not erase the consequence, rewrite the story, or rebuild the old rescue pattern.",
    category: "Relapse",
    href: "/articles/respond-to-relapse-without-enabling",
    nextStep: "Separate relapse support from relapse rescue.",
    tags: ["relapse", "after treatment", "boundaries", "recovery"],
    concern: "The family wants to respond to relapse without rebuilding the old rescue pattern.",
    revenuePath: "coaching",
  },
  {
    id: "after-rehab-boundaries",
    datePublished: "2026-05-09",
    question: "What boundaries should families set after rehab?",
    shortAnswer: "After rehab, boundaries should clarify housing, money, meetings, treatment follow-through, communication, relapse response, and what the family will not return to.",
    category: "After treatment",
    href: "/articles/boundaries-after-rehab",
    nextStep: "Use the after-treatment path before discharge or return home.",
    tags: ["after rehab", "after treatment", "boundaries", "relapse"],
    concern: "The family needs a post-treatment structure before old patterns return.",
    revenuePath: "coaching",
  },
  {
    id: "codependency-definition",
    datePublished: "2026-05-09",
    question: "What is codependency in addiction families?",
    shortAnswer: "Codependency is the pattern where a family member becomes over-responsible for another person's addiction, emotions, consequences, or recovery.",
    category: "Codependency",
    href: "/articles/codependency-addiction-families-breaking-the-cycle",
    nextStep: "Look for where responsibility has shifted away from the person with addiction.",
    tags: ["codependency", "family dynamics", "enabling"],
    concern: "The family member has become over-responsible for another person's addiction, emotions, or recovery.",
    revenuePath: "support",
  },
  {
    id: "professional-guidance",
    datePublished: "2026-05-09",
    question: "When should a family get professional guidance?",
    shortAnswer: "Get professional guidance when safety risk, treatment refusal, repeated relapse, family division, or collapsed boundaries make the next step too important to improvise.",
    category: "Professional guidance",
    href: "/professional-guidance-signs",
    nextStep: "Use the guidance signs page if the family keeps circling the same crisis.",
    tags: ["professional guidance", "coaching", "intervention", "safety"],
    concern: "The next step is too important to keep improvising alone.",
    revenuePath: "coaching",
  },
  {
    id: "family-assessment",
    datePublished: "2026-05-09",
    question: "What is the fastest way to choose the right next step?",
    shortAnswer: "Use the family situation assessment to route the concern into education, free support, coaching, or intervention guidance.",
    category: "Next step",
    href: "/family-situation-assessment",
    nextStep: "Take the assessment before another late-night search spiral.",
    tags: ["assessment", "start here", "coaching", "intervention"],
    concern: "The family needs triage before choosing education, support, coaching, or intervention.",
    revenuePath: "assessment",
  },
  {
    id: "am-i-enabling-adult-child",
    datePublished: "2026-05-09",
    question: "Am I enabling my addicted adult child?",
    shortAnswer: "You may be enabling if your help repeatedly shields your adult child from addiction-related consequences, especially through money, housing, excuses, cleanup, or crisis rescue without treatment or accountability.",
    category: "Adult child addiction",
    href: "/articles/how-to-stop-enabling-adult-child-addiction",
    nextStep: "Look at the last three times you stepped in and ask what consequence your adult child did not have to face.",
    tags: ["adult child", "enabling", "money", "housing", "parent"],
    concern: "A parent is trying to tell the difference between love and a rescue pattern.",
    whatToDo: [
      "List the help you provide most often: money, housing, transportation, legal help, or emotional cleanup.",
      "Ask which of those supports require treatment, honesty, work, or accountability.",
      "Keep emotional connection available while removing support that protects active addiction.",
    ],
    whenToGetHelp: "If your adult child is escalating, refusing treatment, living at home unsafely, or cycling through repeated crises, get outside guidance before changing everything alone.",
    revenuePath: "coaching",
  },
  {
    id: "should-i-kick-addicted-child-out",
    datePublished: "2026-05-09",
    question: "Should I kick my addicted adult child out?",
    shortAnswer: "Do not make the housing decision as a sudden punishment. Decide what conditions protect safety, sobriety, children, money, and the household, then make the next step clear and realistic.",
    category: "Adult child addiction",
    href: "/articles/should-i-let-addicted-adult-child-live-at-home",
    nextStep: "Write the home conditions, the consequence if they are broken, and the safety plan before the conversation.",
    tags: ["adult child", "housing", "home", "safety", "boundaries"],
    concern: "The family home may no longer be safe or stable under the current rules.",
    revenuePath: "coaching",
  },
  {
    id: "spouse-wont-stop-drinking",
    datePublished: "2026-05-09",
    question: "What do I do if my spouse will not stop drinking?",
    shortAnswer: "Stop trying to win a debate about whether the drinking is bad enough. Name the impact, protect money and children, stop covering consequences, and decide whether family coaching or intervention planning is needed.",
    category: "Alcohol",
    href: "/alcohol-intervention-help",
    nextStep: "Write down the concrete impacts of drinking before the next conversation.",
    tags: ["spouse", "alcohol", "drinking", "children", "intervention"],
    concern: "Alcohol is being minimized while the family consequences keep growing.",
    revenuePath: "intervention",
  },
  {
    id: "stop-giving-money",
    datePublished: "2026-05-09",
    question: "How do I stop giving money to someone with addiction?",
    shortAnswer: "Stop by replacing open-ended money with clear recovery-supporting offers. You can pay a provider directly, offer a ride to treatment, or help with a specific safety need without handing over cash.",
    category: "Financial enabling",
    href: "/articles/should-i-give-money-to-someone-with-addiction",
    nextStep: "Choose one sentence you can repeat: 'I cannot give cash, but I can help you connect with treatment.'",
    tags: ["money", "financial", "cash", "enabling", "boundaries"],
    concern: "Money has become the fastest way to calm the crisis and the fastest way to keep the pattern alive.",
    revenuePath: "assessment",
  },
  {
    id: "using-drugs-in-my-house",
    datePublished: "2026-05-09",
    question: "What should I do if my loved one is using drugs in my house?",
    shortAnswer: "Treat drug use in the home as a safety issue, not just a behavior issue. Protect children, medications, vehicles, valuables, and your own stability, then set a boundary the household can actually enforce.",
    category: "Safety",
    href: "/articles/loved-one-using-drugs-in-my-house",
    nextStep: "Decide what must change immediately to protect the home and who needs to be involved.",
    tags: ["drugs", "house", "home", "safety", "boundaries"],
    concern: "Substance use is now affecting the safety and integrity of the home.",
    revenuePath: "intervention",
  },
  {
    id: "call-an-interventionist",
    datePublished: "2026-05-09",
    question: "When should I call an interventionist?",
    shortAnswer: "Call an interventionist when treatment is being refused, risk is escalating, the family is divided, or ordinary conversations have become another part of the cycle.",
    category: "Intervention",
    href: "/intervention-help",
    nextStep: "Use the intervention readiness path if the family cannot stay aligned without professional structure.",
    tags: ["interventionist", "intervention", "refusal", "family", "risk"],
    concern: "The family may need a structured process, not another emotional conversation.",
    revenuePath: "intervention",
  },
  {
    id: "what-to-say-refuses-rehab",
    datePublished: "2026-05-09",
    question: "What should I say to someone who refuses rehab?",
    shortAnswer: "Keep it short, specific, and focused on impact. Avoid arguing about labels. State what you see, what you are willing to support, and what you will no longer protect.",
    category: "Treatment refusal",
    href: "/articles/what-to-do-when-someone-refuses-rehab",
    nextStep: "Prepare the message before the conversation so panic does not write it for you.",
    tags: ["rehab", "refuses", "treatment", "conversation", "intervention"],
    concern: "The family needs language that does not turn into begging, debating, or rescuing.",
    revenuePath: "coaching",
  },
  {
    id: "family-disagrees-boundaries",
    datePublished: "2026-05-09",
    question: "What if my family disagrees about addiction boundaries?",
    shortAnswer: "Family disagreement often keeps addiction protected. Start by aligning around safety, money, children, and what nobody will cover up anymore, even if everyone is not ready for the same boundary.",
    category: "Family dynamics",
    href: "/family-addiction-consultation",
    nextStep: "Get the decision-makers into one conversation before announcing a major boundary.",
    tags: ["family", "boundaries", "alignment", "coaching", "intervention"],
    concern: "The addiction is benefiting from divided family responses.",
    revenuePath: "coaching",
  },
  {
    id: "two-households",
    datePublished: "2026-08-17",
    question: "What if the other house is running a different plan?",
    shortAnswer: "Two houses. One disease. If one parent pays rent and the other hands over the keys, nothing holds. Money, housing, and contact have to be the same line in both kitchens. You cannot control the other house. You can stop being the second rescue.",
    category: "Family dynamics",
    href: "/two-households",
    nextStep: "Write the three lines you will hold even if the other house will not: money, housing, contact.",
    tags: ["family", "divorced", "split", "two households", "enabling", "boundaries", "kids"],
    concern: "The other parent is undoing the line, and the disease is using the gap.",
    whatToDo: [
      "Name money, housing, and contact as the same line in your kitchen.",
      "Do not send the kids with a message for the other parent.",
      "Do not match their rescue so you do not look like the mean one.",
    ],
    whenToGetHelp: "If treatment is being refused and the split is now a safety or refusal case, get structured help instead of another 11pm argument.",
    revenuePath: "assessment",
    primaryCtaLabel: "Read the two-households page",
    primaryCtaHref: "/two-households",
    primaryCtaDescription: "Best when divorced, separated, or never-married parents are running two different plans.",
  },
  {
    id: "boundaries-vs-ultimatums",
    datePublished: "2026-05-09",
    question: "What is the difference between a boundary and an ultimatum?",
    shortAnswer: "A boundary defines what you will do to protect safety, honesty, money, or stability. An ultimatum tries to force someone else to change through pressure or threat.",
    category: "Boundaries",
    href: "/family-support-guide",
    nextStep: "Rewrite the statement so it starts with what you will do, not what they must do.",
    tags: ["boundaries", "ultimatum", "control", "family dynamics"],
    concern: "The family needs a clear limit without turning the conversation into a power struggle.",
    revenuePath: "support",
  },
  {
    id: "loved-one-overdosed-what-now",
    datePublished: "2026-05-11",
    question: "What should a family do after a loved one overdoses?",
    shortAnswer: "Treat an overdose as a medical and family-system emergency. After immediate medical care, the family should stop minimizing the risk, align quickly, prepare treatment options, and get professional guidance before the next crisis.",
    category: "Safety",
    href: "/intervention-help",
    nextStep: "If overdose risk is present, move from education into intervention readiness or direct professional guidance.",
    tags: ["overdose", "safety", "fentanyl", "intervention", "treatment"],
    concern: "The family may be tempted to feel relief once the immediate danger passes, but the risk pattern is still active.",
    whatToDo: [
      "Handle immediate medical risk first, including emergency services when needed.",
      "Document what happened while details are still clear.",
      "Decide what the family will no longer normalize after the overdose.",
      "Prepare treatment or intervention guidance before another high-risk window opens.",
    ],
    whenToGetHelp: "If there has been an overdose, suspected overdose, fentanyl exposure, dangerous withdrawal, or repeated refusal of care, the family should get outside guidance immediately.",
    revenuePath: "intervention",
    primaryCtaLabel: "Book an intervention consultation",
    primaryCtaHref: "https://freedominterventions.com/book-intervention-consultation?utm_source=nomoreenabling&utm_medium=answer_page&utm_campaign=urgent_intervention_answer&utm_content=overdose#booking",
    primaryCtaDescription: "Best when overdose risk means the family needs professional structure now, not another article.",
  },
  {
    id: "family-meeting-before-confronting-addiction",
    datePublished: "2026-05-11",
    question: "Should our family meet before confronting someone about addiction?",
    shortAnswer: "Yes. Families should align before a major conversation whenever safety, treatment refusal, money, housing, or children are involved. A divided family usually gives addiction more room to maneuver.",
    category: "Family dynamics",
    href: "/family-addiction-consultation",
    nextStep: "Use a support meeting or private guidance session before the family confronts the problem alone.",
    tags: ["family", "alignment", "conversation", "support", "intervention"],
    concern: "The family wants to act, but different relatives may still be protecting different parts of the pattern.",
    whatToDo: [
      "Name the shared concern before debating the solution.",
      "Agree on what the family will stop covering up.",
      "Choose one person to lead the conversation instead of everyone reacting at once.",
    ],
    whenToGetHelp: "If the family cannot align around money, housing, treatment, safety, or consequences, get support before the confrontation.",
    revenuePath: "support",
    primaryCtaLabel: "Join the free Family Squares support meeting",
    primaryCtaHref: "https://soberhelpline.com/family-squares?utm_source=nomoreenabling&utm_medium=answer_page&utm_campaign=family_alignment_answer",
    primaryCtaDescription: "Best when the family needs live support before a conversation turns into another fight.",
  },
  {
    id: "treatment-bed-ready-refuses-to-go",
    datePublished: "2026-05-11",
    question: "What if treatment is available but my loved one refuses to go?",
    shortAnswer: "A treatment option does not help if the family has no plan for refusal. Stop pleading in the moment, align the family, clarify boundaries, and decide whether the situation now needs intervention structure.",
    category: "Treatment refusal",
    href: "/what-to-do-when-they-refuse-treatment",
    nextStep: "Move into the treatment refusal path and decide whether coaching or intervention planning is needed.",
    tags: ["treatment", "refuses", "rehab", "intervention", "boundaries"],
    concern: "The family may have done the research but not prepared for the predictable no.",
    whatToDo: [
      "Keep the treatment option ready, but stop making the whole plan depend on one emotional yes.",
      "Ask what consequence the family is still removing while treatment is refused.",
      "Prepare a unified response before the next window opens.",
    ],
    whenToGetHelp: "If the family has treatment available and the loved one still refuses, professional intervention guidance may be the missing structure.",
    revenuePath: "intervention",
    primaryCtaLabel: "Book an intervention consultation",
    primaryCtaHref: "https://freedominterventions.com/book-intervention-consultation?utm_source=nomoreenabling&utm_medium=answer_page&utm_campaign=urgent_intervention_answer&utm_content=treatment_refusal#booking",
    primaryCtaDescription: "Best when a treatment option exists but refusal keeps collapsing the plan.",
  },
  {
    id: "addiction-affecting-children-home",
    datePublished: "2026-05-11",
    question: "What should I do if addiction is affecting children in the home?",
    shortAnswer: "When children are affected, the question changes from comfort to protection. The family needs immediate clarity around safety, exposure, emotional harm, supervision, transportation, and what adults will no longer excuse.",
    category: "Safety",
    href: "/family-addiction-consultation",
    nextStep: "Get a private family guidance session if children are being pulled into the addiction pattern.",
    tags: ["children", "home", "safety", "spouse", "boundaries"],
    concern: "Children may be adapting to chaos that adults have started calling normal.",
    whatToDo: [
      "Identify what the children have seen, heard, missed, or been asked to carry.",
      "Stop asking children to keep secrets or manage adult emotions.",
      "Set adult boundaries around intoxication, driving, conflict, and supervision.",
    ],
    whenToGetHelp: "If children are exposed to intoxication, unsafe driving, violence, neglect, frightening conflict, or emotional caretaking, get outside guidance quickly.",
    revenuePath: "coaching",
    primaryCtaLabel: "Book a private family consultation",
    primaryCtaHref: "https://freedominterventions.com/book-intervention-consultation?utm_source=nomoreenabling&utm_medium=answer_page&utm_campaign=urgent_family_safety_answer&utm_content=children_home#booking",
    primaryCtaDescription: "Best when children are being affected and the family needs a practical safety conversation.",
  },
  {
    id: "how-fast-should-family-act-addiction-crisis",
    datePublished: "2026-05-11",
    question: "How fast should a family act when addiction is getting worse?",
    shortAnswer: "Act as soon as risk, refusal, or family exhaustion is escalating. You do not need to wait for a dramatic rock bottom. The first action may be support, coaching, assessment, or intervention planning.",
    category: "Next step",
    href: "/family-situation-assessment",
    nextStep: "Use the family situation assessment to choose the right level of action today.",
    tags: ["crisis", "risk", "assessment", "coaching", "intervention"],
    concern: "The family is trying to decide whether the situation is serious enough to stop waiting.",
    whatToDo: [
      "Look at the trend, not just the latest apology.",
      "Ask what has become more dangerous, expensive, dishonest, or unstable in the last 30 days.",
      "Choose the lowest effective next step, but do not choose inaction just because everyone is tired.",
    ],
    whenToGetHelp: "If the pattern is escalating faster than the family can respond, use assessment or professional guidance before the next crisis sets the timeline.",
    revenuePath: "assessment",
  },
];

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "enabling",
    term: "Enabling",
    plainDefinition: "Enabling means helping in a way that protects addiction from consequences and keeps the family stuck in the same crisis pattern instead of moving toward treatment, honesty, or recovery.",
    expandedAnswer: "Enabling usually starts as love, fear, guilt, or crisis management. It becomes harmful when the family repeatedly softens reality, covers consequences, provides money or housing without accountability, or keeps the addiction system comfortable enough to continue. If you are asking what enabling means because the pattern is happening at home, the next step is not a bigger lecture. Name the rescue behavior, stop the help that is feeding active addiction, and get support for a boundary the family can actually hold.",
    examples: ["Paying rent, a phone bill or a car payment so the loss never arrives while drinking or drug use continues.", "Calling an employer, school or partner with an excuse for a missed day.", "Cleaning up, replacing what was broken or sold, or hiding the evidence from the rest of the family.", "Bailing someone out of jail or paying legal fees with no change expected afterward.", "Accepting another promise to stop and dropping the boundary that was just set."],
    notThis: "Enabling is not the same as loving someone or helping them. Driving a loved one to a detox appointment, paying a treatment deposit directly to the program, or keeping naloxone at home are help, because they point toward safety and recovery rather than shielding the addiction.",
    instead: ["Name one specific rescue you keep repeating, such as covering rent or making excuses.", "Decide what you will do instead, and say it once, calmly, without a lecture.", "Let the natural consequence land while staying warm and available for treatment.", "Get support for yourself so guilt does not pull you back into rescuing."],
    faqs: [
      { question: "Is enabling the same as codependency?", answer: "They overlap but are not identical. Enabling describes specific actions that protect the addiction from consequences. Codependency describes the deeper pattern of over-responsibility that often drives those actions." },
      { question: "Can you stop enabling without abandoning someone?", answer: "Yes. Stopping enabling means you stop funding or shielding the addiction, not that you stop loving the person. You can stay in contact, offer treatment and keep caring while refusing to rescue." },
    ],
    relatedTerms: ["codependency", "financial-enabling", "emotional-enabling", "natural-consequence"],
    relatedLinks: [
      { label: "Check if you are helping or enabling", href: "/helping-or-enabling" },
      { label: "Enabling Answer Center", href: "/enabling-answer-center" },
      { label: "Get family addiction coaching for the next step", href: "/family-addiction-coaching" },
      { label: "Use Family Bridge for shared follow-through", href: "/support/family-bridge" },
    ],
  },
  {
    slug: "boundary",
    term: "Boundary",
    plainDefinition: "A boundary is a clear statement of what you will do to protect safety, honesty, and stability.",
    expandedAnswer: "A boundary is not a speech, a threat, or a way to control another person. It defines your own action if a behavior continues. In addiction families, boundaries work best when they are specific, realistic, and connected to follow-through.",
    examples: ["\"I won't give you money, but I will drive you to an assessment.\"", "\"If you come home drunk, you can't stay here that night.\"", "\"I'll answer the phone, but I'll end the call if you yell.\"", "\"I'm not going to lie to your employer for you anymore.\""],
    notThis: "A boundary is not a threat, an ultimatum or an attempt to control someone else's behavior. \"You have to stop drinking\" is a demand. \"I won't stay in the house when you're drinking\" is a boundary, because it describes what you will do.",
    instead: ["Start with one boundary you are certain you can keep.", "State it in one or two sentences, describing your own action.", "Follow through the first time it is tested; that is when it becomes real.", "Expect pushback and plan in advance how you will respond."],
    faqs: [
      { question: "What makes a boundary hold?", answer: "Follow-through. A boundary is only as strong as what happens the first time it is crossed. Choose limits you can keep consistently, and get support so you are not holding them alone." },
      { question: "Are boundaries selfish?", answer: "No. Boundaries protect your safety and stability, and they stop the family from cushioning the addiction. Many people only consider treatment once their family's limits are consistent." },
    ],
    relatedTerms: ["natural-consequence", "enabling", "codependency", "family-system"],
    relatedLinks: [
      { label: "Family Support Guide", href: "/family-support-guide" },
      { label: "How do I set boundaries with an addicted spouse?", href: "/answers/spouse-addiction" },
      { label: "Boundaries Course", href: "/boundaries-course" },
    ],
  },
  {
    slug: "codependency",
    term: "Codependency",
    plainDefinition: "Codependency is over-responsibility for another person's addiction, emotions, choices, or recovery.",
    expandedAnswer: "In addiction families, codependency often looks like monitoring, rescuing, over-functioning, making excuses, absorbing consequences, or tying your own peace to whether the addicted person is okay today.",
    examples: ["Checking their location, phone or bank account to manage your own anxiety.", "Feeling calm only when the addicted person is okay today.", "Taking over their bills, appointments and responsibilities.", "Hiding the problem from relatives or friends to protect the family image.", "Losing track of your own health, friendships and interests."],
    notThis: "Codependency is not a diagnosis or a character flaw. It is a learned survival pattern that makes sense in a home organized around addiction. Recognizing it is the starting point for change, not a reason for shame.",
    instead: ["Notice where your mood depends on their choices.", "Hand back one responsibility that belongs to them.", "Rebuild one part of your own life, such as sleep, a friendship or a routine.", "Join a family support group such as Al-Anon or Nar-Anon, or work with a coach or therapist."],
    faqs: [
      { question: "What are the signs of codependency with an addicted loved one?", answer: "Constant worry about their choices, monitoring their behavior, rescuing them from consequences, making excuses, and feeling responsible for their recovery are common signs." },
      { question: "Can codependency be changed?", answer: "Yes. Families change codependent patterns through education, support groups, coaching or therapy, and small consistent changes in how they respond." },
    ],
    relatedTerms: ["enabling", "emotional-enabling", "family-system", "boundary"],
    relatedLinks: [
      { label: "Codependency Signs", href: "/articles/codependency-signs-loved-one-addiction" },
      { label: "Family Addiction Coaching", href: "/family-addiction-coaching" },
    ],
  },
  {
    slug: "treatment-refusal",
    term: "Treatment Refusal",
    plainDefinition: "Treatment refusal is the repeated rejection, delay, or avoidance of addiction assessment or care.",
    expandedAnswer: "Treatment refusal becomes more serious when consequences escalate, safety risk rises, promises keep breaking, or the family continues adjusting life around a problem the loved one will not address.",
    examples: ["\"I can stop on my own whenever I want.\"", "Agreeing to go to treatment, then canceling the intake.", "Minimizing the problem by comparing themselves with people who are \"worse.\"", "Leaving treatment early and returning home."],
    notThis: "Treatment refusal does not mean the situation is hopeless or that the family has to wait for rock bottom. Many people who enter treatment were refusing it at first. What changes the outcome is how the family prepares and responds.",
    instead: ["Stop debating whether there is a problem; describe its impact instead.", "Research treatment options in advance, so a yes can turn into a bed quickly.", "Remove the rescues that make refusal comfortable.", "Consider family coaching or a professionally guided intervention."],
    faqs: [
      { question: "What should a family do when someone refuses rehab?", answer: "Stop arguing about the label, align the family on boundaries, have a treatment option ready, and consider professional guidance. Refusal is often where an intervention becomes appropriate." },
      { question: "Should we wait for rock bottom?", answer: "No. Waiting can mean waiting for a crisis that is dangerous or fatal. Families can raise the stakes of continuing to use, without abandoning the person, long before rock bottom." },
    ],
    relatedTerms: ["intervention", "boundary", "family-addiction-coaching", "natural-consequence"],
    relatedLinks: [
      { label: "Treatment Refusal Page", href: "/what-to-do-when-they-refuse-treatment" },
      { label: "Treatment Resistance Hub", href: "/topic-hubs/treatment-resistance" },
    ],
  },
  {
    slug: "intervention",
    term: "Intervention",
    plainDefinition: "An intervention is a structured process that helps a family present treatment options, impact, and boundaries with professional guidance.",
    expandedAnswer: "A good intervention is not a surprise attack. It is preparation, family alignment, treatment planning, boundary clarity, and a carefully guided conversation when addiction has outgrown informal talks.",
    examples: ["A family meets with a professional interventionist to plan before anyone talks to their loved one.", "Each family member prepares what they will say and which boundaries they will hold.", "A treatment program is chosen in advance, so there is a clear next step if the answer is yes.", "The family keeps its plan, including boundaries, if the answer is no."],
    notThis: "An intervention is not an ambush, a shaming session or a guarantee. Modern interventions focus on preparation, respect and a clear invitation to treatment, along with what the family will change either way.",
    instead: ["Clarify the risk: substances, safety, mental health and treatment history.", "Get the family aligned before involving your loved one.", "Line up a treatment option and plan logistics.", "Use a professional interventionist to guide the process."],
    faqs: [
      { question: "When is it time for an intervention?", answer: "When treatment keeps getting refused, consequences are escalating, safety is deteriorating, or the family can no longer stay aligned on its own. Waiting for a crisis is rarely the safer choice." },
      { question: "Who provides professional interventions?", answer: "Professional interventionists plan and lead the process with the family. Matt Brown, the founder of No More Enabling, is an Oregon-based interventionist who travels to families across eleven western states." },
    ],
    relatedTerms: ["treatment-refusal", "boundary", "family-system", "family-addiction-coaching"],
    relatedLinks: [
      { label: "Intervention Help", href: "/intervention-help" },
      { label: "Adult Child Intervention", href: "/addiction-intervention-for-adult-child" },
      { label: "Intervention services by state, province and city", href: "/intervention-services" },
    ],
  },
  {
    slug: "financial-enabling",
    term: "Financial Enabling",
    plainDefinition: "Financial enabling is money support that reduces the pressure to face addiction-related consequences.",
    expandedAnswer: "Examples include paying rent, bills, legal costs, fines, debts, repairs, or emergencies in ways that allow active addiction to continue without a recovery-supporting plan.",
    examples: ["Paying rent or a car payment while active drug or alcohol use continues.", "Covering overdrafts, fines or debts so the consequence never arrives.", "Giving cash \"for groceries\" that may fund the addiction.", "Paying bail or legal fees repeatedly, with no change expected.", "Replacing things that were sold or lost because of using."],
    notThis: "Spending money on a loved one is not automatically enabling. Paying a treatment program directly, buying groceries rather than giving cash, or covering a recovery-related cost are forms of support that point toward recovery.",
    instead: ["List every payment you make, and ask whether each one supports recovery or shields the addiction.", "Pay providers directly instead of giving cash.", "Tie any ongoing support to treatment participation, stated clearly in advance.", "Protect your own finances, including your accounts and credit."],
    faqs: [
      { question: "Should I give money to someone with addiction?", answer: "Cash is very hard to keep from funding the addiction. If you want to help, pay specific recovery-related costs directly, and stop paying for things that let active use continue comfortably." },
      { question: "Is paying my adult child's rent enabling?", answer: "It can be when use is active and nothing is expected in return. It becomes support when it is time-limited and tied to treatment and clear expectations." },
    ],
    relatedTerms: ["enabling", "natural-consequence", "boundary", "recovery-support"],
    relatedLinks: [
      { label: "Financial Enabling Hub", href: "/topic-hubs/financial-enabling" },
      { label: "Should I Give Money?", href: "/articles/should-i-give-money-to-someone-with-addiction" },
    ],
  },
  {
    slug: "emotional-enabling",
    term: "Emotional Enabling",
    plainDefinition: "Emotional enabling is managing another person's feelings so they do not have to face discomfort, shame, grief, or responsibility.",
    expandedAnswer: "Families often emotionally enable by calming every crisis, absorbing every mood swing, avoiding honest conversations, or making themselves responsible for the addicted person's emotional state.",
    examples: ["Calming every crisis so they never have to feel the weight of it.", "Avoiding honest conversations to prevent a blowup.", "Absorbing anger, blame or mood swings without limits.", "Feeling responsible for their happiness, shame or recovery."],
    notThis: "Emotional enabling is not empathy. You can validate someone's pain and still refuse to manage their emotions for them or protect them from the discomfort that might motivate change.",
    instead: ["Acknowledge feelings without fixing them: \"I can see you're upset.\"", "Let uncomfortable conversations happen, calmly and briefly.", "Set limits on how you will be spoken to.", "Rebuild your own emotional supports outside the relationship."],
    faqs: [
      { question: "What is the family \"emotional regulator\" role?", answer: "It is the family member who absorbs and calms everyone else's emotions, often at the cost of their own health. In addiction families it can keep the addiction comfortable and lead to burnout." },
      { question: "Is avoiding arguments enabling?", answer: "It can be when keeping the peace means never naming the problem or holding a boundary. Calm, honest conversations are different from constant appeasement." },
    ],
    relatedTerms: ["enabling", "codependency", "boundary", "family-system"],
    relatedLinks: [
      { label: "Emotional Enabling", href: "/articles/emotional-enabling-family-regulator-burnout" },
      { label: "Family Support Guide", href: "/family-support-guide" },
    ],
  },
  {
    slug: "natural-consequence",
    term: "Natural Consequence",
    plainDefinition: "A natural consequence is the real-world result of a person's behavior when the family does not intercept it.",
    expandedAnswer: "Natural consequences are not punishments created by the family. They are the effects of missed obligations, broken trust, unpaid bills, unsafe behavior, or treatment refusal when rescue does not erase reality.",
    examples: ["Losing a job after repeated missed shifts.", "Facing a court date without the family paying for everything.", "Not having money for something because it was spent on using.", "Friends or relatives pulling back after broken promises."],
    notThis: "A natural consequence is not a punishment invented by the family. Grounding an adult or shouting at them is punishment. Simply not stepping in to absorb the result of their own choices is allowing a natural consequence.",
    instead: ["Identify where you usually step in to absorb consequences.", "Decide in advance which ones you will no longer intercept.", "Stay warm and available, and keep offering treatment.", "Never allow a consequence that puts someone's life at immediate risk; call 911 in an emergency."],
    faqs: [
      { question: "Is letting natural consequences happen cruel?", answer: "No. It lets reality reach the person instead of being absorbed by the family. Safety emergencies are the exception: always respond to medical danger, overdose or a threat of self-harm." },
      { question: "What is the difference between a consequence and a lecture?", answer: "A lecture is words; a consequence is reality. Families often lecture while still removing every consequence, which teaches that nothing has to change." },
    ],
    relatedTerms: ["enabling", "boundary", "financial-enabling", "crisis-support"],
    relatedLinks: [
      { label: "Should I give money to someone with addiction?", href: "/answers/money-help" },
      { label: "Consequences vs Lectures", href: "/articles/consequences-vs-lectures-addiction" },
      { label: "Helping or Enabling?", href: "/helping-or-enabling" },
    ],
  },
  {
    slug: "family-system",
    term: "Family System",
    plainDefinition: "The family system is the pattern of roles, reactions, rescues, silences, and rules that forms around addiction.",
    expandedAnswer: "Addiction changes more than one person. It trains the whole family to adapt. Understanding the system helps families stop treating each crisis as isolated and start changing the pattern underneath it.",
    examples: ["One person becomes the rescuer and another the peacekeeper.", "Unspoken rules form: don't talk about it, don't upset them, don't tell anyone.", "Siblings and children take on roles such as the hero, the scapegoat or the lost child.", "The whole family's schedule and mood revolve around the addicted person."],
    notThis: "Looking at the family system is not blaming the family for the addiction. Every member is responding to a hard situation. Seeing the pattern helps everyone stop reacting to each crisis separately.",
    instead: ["Notice which role each family member plays, including your own.", "Talk openly with other family members to get on the same page.", "Agree on shared boundaries so the addiction can't split the family.", "Consider family coaching, therapy or support groups for the whole family."],
    faqs: [
      { question: "What are family roles in addiction?", answer: "Common roles include the enabler or caretaker, the hero, the scapegoat, the mascot and the lost child. They develop to cope with the stress of addiction and can persist even after recovery begins." },
      { question: "Does the family need to change if the addicted person gets help?", answer: "Yes. Old patterns can pull everyone back into crisis. Families who do their own work support recovery and protect their own well-being." },
    ],
    relatedTerms: ["codependency", "enabling", "boundary", "family-addiction-coaching"],
    relatedLinks: [
      { label: "Family System Notes", href: "/family-system-notes" },
      { label: "Start Here", href: "/start-here" },
    ],
  },
  {
    slug: "family-addiction-coaching",
    term: "Family Addiction Coaching",
    plainDefinition: "Family addiction coaching is practical guidance for loved ones who need help with boundaries, treatment decisions, communication, and next steps.",
    expandedAnswer: "Coaching does not replace treatment, therapy, medical care, or crisis support. It helps families make steadier decisions and stop reacting from panic, guilt, or exhaustion.",
    examples: ["Deciding whether to keep paying rent for an adult child in active addiction.", "Preparing for a conversation about treatment.", "Getting parents or spouses on the same page about boundaries.", "Planning for a loved one's return home from treatment."],
    notThis: "Family addiction coaching is not therapy, medical treatment or crisis care, and it does not replace treatment for the person with the addiction. It focuses on practical decisions and next steps for the family.",
    instead: ["Write down the decisions you keep going back and forth on.", "Request a private consultation to sort what fits your situation.", "Use coaching alongside support groups and treatment, not instead of them.", "If safety is at risk, use crisis resources first."],
    faqs: [
      { question: "Who is family addiction coaching for?", answer: "Parents, spouses, siblings and other loved ones who feel stuck between rescuing and giving up, and who want a clear plan for boundaries, money, treatment refusal or relapse." },
      { question: "Is family coaching the same as an intervention?", answer: "No. Coaching helps families make steadier decisions over time. An intervention is a structured process for inviting someone into treatment. Coaching can help a family decide whether an intervention fits." },
    ],
    relatedTerms: ["intervention", "boundary", "family-system", "treatment-refusal"],
    relatedLinks: [
      { label: "Family Addiction Coaching", href: "/family-addiction-coaching" },
      { label: "Family Consultation", href: "/family-addiction-consultation" },
    ],
  },
  {
    slug: "recovery-support",
    term: "Recovery Support",
    plainDefinition: "Recovery support is help that points toward accountability, treatment, honesty, safety, and long-term stability.",
    expandedAnswer: "Recovery support is different from rescue. It can include rides to treatment, emotional encouragement, meeting participation, safe housing with clear expectations, and family support that does not remove responsibility.",
    examples: ["Driving someone to treatment, appointments or meetings.", "Offering safe housing with clear expectations about sobriety.", "Encouraging honest conversations about cravings or relapse warning signs.", "Taking part in family programming at their treatment program.", "Celebrating milestones without taking over their recovery."],
    notThis: "Recovery support is not rescue. Doing their work for them, monitoring every move or removing every difficulty can slow recovery. Support points toward accountability; rescue removes it.",
    instead: ["Ask what support would help, instead of assuming.", "Keep agreements clear and written if needed.", "Respond to relapse warning signs early, without panic.", "Keep working on your own recovery as a family member."],
    faqs: [
      { question: "How do you support recovery without enabling?", answer: "Support the actions that move recovery forward, such as treatment, meetings, honesty and safety, and stop paying for or protecting behavior that keeps active use comfortable." },
      { question: "What if they relapse?", answer: "Relapse is common in recovery and does not mean failure. Respond calmly, protect safety, keep your boundaries and encourage a return to treatment or support." },
    ],
    relatedTerms: ["enabling", "boundary", "natural-consequence", "family-system"],
    relatedLinks: [
      { label: "Support Recovery Without Enabling", href: "/articles/support-recovery-without-enabling" },
      { label: "Family Support Guide", href: "/family-support-guide" },
    ],
  },
  {
    slug: "crisis-support",
    term: "Crisis Support",
    plainDefinition: "Crisis support is immediate help when safety, overdose, violence, suicidal thinking, or dangerous withdrawal may be present.",
    expandedAnswer: "No More Enabling is educational and not a crisis service. If someone is in immediate danger, call emergency services. If there is suicidal thinking or threat of self-harm in the United States, call or text 988.",
    examples: ["Signs of overdose: unresponsiveness, slow or stopped breathing, or blue lips.", "Talk of suicide, self-harm or wanting to die.", "Threats or violence toward others.", "Severe alcohol or sedative withdrawal, such as seizures, confusion or hallucinations."],
    notThis: "Crisis support is not the same as an intervention, coaching or treatment planning. Those happen when there is no immediate danger. In a crisis, safety comes first.",
    instead: ["Call 911 if someone is in immediate danger or may be overdosing.", "If you have naloxone and suspect an opioid overdose, give it and call 911.", "Call or text 988, the Suicide & Crisis Lifeline, for suicidal thinking or a mental health crisis.", "Once the crisis has passed, plan the next step with professional guidance."],
    faqs: [
      { question: "What should I do if I think someone is overdosing?", answer: "Call 911 immediately. If you have naloxone and suspect opioids, give it. Stay with the person and follow the dispatcher's instructions. Many states have Good Samaritan laws that protect people who call for help." },
      { question: "Is No More Enabling a crisis service?", answer: "No. It is educational. In an emergency, call 911. For suicidal thinking or a mental health crisis, call or text 988. For treatment referrals, the SAMHSA National Helpline is 1-800-662-4357." },
    ],
    relatedTerms: ["natural-consequence", "intervention", "recovery-support", "treatment-refusal"],
    relatedLinks: [
      { label: "Crisis and Safety Hub", href: "/topic-hubs/crisis-and-safety" },
      { label: "Professional Guidance Signs", href: "/professional-guidance-signs" },
    ],
  },
];

export const comparisonAnswers: ComparisonAnswer[] = [
  {
    title: "Helping vs. enabling",
    plainAnswer: "Helping supports responsibility. Enabling protects addiction from consequences.",
    leftLabel: "Helping",
    leftDefinition: "Specific support that points toward treatment, honesty, accountability, safety, or recovery.",
    rightLabel: "Enabling",
    rightDefinition: "Rescue that removes discomfort, conceals consequences, or lets the addiction keep running the family system.",
    href: "/helping-or-enabling",
  },
  {
    title: "Boundaries vs. ultimatums",
    plainAnswer: "A boundary defines your action. An ultimatum tries to force someone else's action.",
    leftLabel: "Boundary",
    leftDefinition: "What I will do to protect safety, honesty, money, children, or my own stability.",
    rightLabel: "Ultimatum",
    rightDefinition: "A threat meant to pressure someone else into changing immediately.",
    href: "/answers/boundaries-vs-ultimatums",
  },
  {
    title: "Support vs. rescue",
    plainAnswer: "Support stays connected to recovery. Rescue erases reality.",
    leftLabel: "Support",
    leftDefinition: "Care that helps someone move toward responsibility, treatment, or stability.",
    rightLabel: "Rescue",
    rightDefinition: "Taking over consequences so the addiction does not have to face them.",
    href: "/articles/support-vs-sacrifice-addiction-families",
  },
  {
    title: "Coaching vs. intervention",
    plainAnswer: "Coaching helps the family get clear. Intervention helps the family act when addiction has outgrown ordinary conversations.",
    leftLabel: "Coaching",
    leftDefinition: "A private strategy session for boundaries, communication, treatment questions, and family alignment.",
    rightLabel: "Intervention",
    rightDefinition: "A structured professional process when treatment refusal, escalating risk, or family division requires a formal plan.",
    href: "/family-addiction-consultation",
  },
];

// Returns null when nothing matches. Falling back to aeoAnswers[0] put the
// "How do I know if I am helping or enabling?" direct answer (and its FAQPage
// schema) on unrelated articles such as fentanyl or Delta-8 guides.
export const getAeoArticleAnswer = (article: AeoArticleSource): AeoAnswer | null => {
  const haystack = `${article.title} ${article.excerpt} ${article.categories.join(" ")}`.toLowerCase();

  const matchingAnswer = aeoAnswers.find((answer) =>
    answer.tags.some((tag) => haystack.includes(tag)),
  );

  return matchingAnswer ?? null;
};

export const getNextBestAnswerLinks = (article: AeoArticleSource): AeoAnswer[] => {
  const haystack = `${article.title} ${article.excerpt} ${article.categories.join(" ")}`.toLowerCase();
  const scored = aeoAnswers.map((answer) => ({
    answer,
    score: answer.tags.reduce((total, tag) => total + (haystack.includes(tag) ? 1 : 0), 0),
  }));

  return scored
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ answer }) => answer)
    .slice(0, 4);
};

export const getCommercialHowToSteps = (page: CommercialHowToSource) =>
  page.process.map((step: CommercialHowToSource["process"][number]) => ({
    name: step.title,
    text: step.body,
  }));

export const glossaryTermPaths = glossaryTerms.map((term) => `/glossary/${term.slug}`);
export const answerDetailPath = (answer: AeoAnswer) => `/answers/${answer.id}`;
export const answerDetailPaths = aeoAnswers.map(answerDetailPath);

export const getRelatedAnswers = (answer: AeoAnswer): AeoAnswer[] => {
  const related = aeoAnswers
    .filter((candidate) => candidate.id !== answer.id)
    .map((candidate) => ({
      answer: candidate,
      score: candidate.tags.reduce((total, tag) => total + (answer.tags.includes(tag) ? 1 : 0), 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ answer: candidate }) => candidate);

  return related.slice(0, 3);
};

export const getRelatedGlossaryTerms = (answer: AeoAnswer): GlossaryTerm[] =>
  glossaryTerms
    .filter((term) => {
      const termNeedle = `${term.term} ${term.slug}`.toLowerCase();
      return answer.tags.some((tag) => termNeedle.includes(tag) || tag.includes(term.slug));
    })
    .slice(0, 3);
