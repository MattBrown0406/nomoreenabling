export interface TopicHub {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  intro: string;
  bestFor: string;
  directAnswer?: string;
  firstMoves?: string[];
  categories: string[];
  featuredSlugs: string[];
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  searchIntent: string;
  sponsorCategory: string;
  keyQuestions: string[];
  guideSections: { heading: string; body: string }[];
}

export const topicHubs: TopicHub[] = [
  {
    slug: "adult-child-addiction",
    title: "Adult child addiction: how parents can help without carrying the addiction",
    shortTitle: "Adult Child Addiction",
    description: "Guidance for parents trying to support an addicted adult child without funding, housing, or rescuing the pattern that keeps repeating.",
    intro: "This hub is for parents whose adult child is struggling with addiction and whose family keeps getting pulled into money, housing, treatment refusal, relapse, or crisis decisions.",
    bestFor: "Best when you are asking how to stay loving without becoming the safety net for active addiction.",
    directAnswer: "Support your adult child in ways that point toward treatment, honesty, work, and safety. Pull back from money, housing, excuses, or rescue that repeatedly protects active addiction from consequences.",
    firstMoves: [
      "List the money, housing, transportation, and crisis help you are providing now.",
      "Decide which supports require treatment, honesty, sobriety, or clear home rules.",
      "Get the adults in the family aligned before the next rescue decision or treatment argument.",
    ],
    categories: ["Adult Child Addiction", "Enabling", "Boundaries", "Family Support"],
    featuredSlugs: [
      "how-to-stop-enabling-adult-child-addiction",
      "should-i-let-addicted-adult-child-live-at-home",
      "financial-boundaries-with-addicted-adult-child",
      "when-adult-child-refuses-addiction-treatment",
    ],
    primaryCta: { label: "Take the helping vs enabling assessment", href: "/helping-or-enabling" },
    secondaryCta: { label: "Request guidance from Matt", href: "/work-with-matt" },
    searchIntent: "Parents of adult children who are searching for practical help around enabling, housing, money, treatment refusal, and family boundaries.",
    sponsorCategory: "Parent-focused addiction education, treatment navigation, intervention services, family coaching, and recovery support.",
    keyQuestions: [
      "How do I stop enabling my addicted adult child?",
      "Should I let my addicted adult child live at home?",
      "Should I give money to my adult child if they are using?",
      "What do I do if my adult child refuses treatment?",
    ],
    guideSections: [
      {
        heading: "Parents need a different kind of clarity",
        body: "Adult child addiction creates a uniquely painful bind. Your child is grown, but your attachment system still responds like a parent. That is why generic advice like 'just stop helping' often fails. Parents need language, boundaries, and support that honor the love while changing the system that addiction has been using.",
      },
      {
        heading: "When your adult child asks to come home",
        body: "You can miss your child and still have questions about living together again. What happened the last time they stayed? Which house rules could you and the other adults in your home agree to keep?",
      },
      {
        heading: "What you can still offer",
        body: "If your answer to a request for cash is no, you might say, “I love you. I can’t send money, but I can sit with you while you call about treatment.” If your child says no, you can still talk with your family about how to handle the next request.",
      },
    ],
  },
  {
    slug: "financial-enabling",
    title: "Financial enabling: when money keeps addiction protected",
    shortTitle: "Financial Enabling",
    description: "A practical hub for families deciding when to stop giving cash, paying rent, covering bills, or absorbing financial consequences tied to addiction.",
    intro: "This hub is for parents, spouses, siblings, and friends who keep getting pulled into money requests, rent emergencies, unpaid bills, legal costs, and promises that this will be the last time.",
    bestFor: "Best when you need to help without becoming the financial safety net that keeps the addiction cycle alive.",
    directAnswer: "Money becomes enabling when it repeatedly removes consequences without moving the person toward treatment, accountability, or safety. If support stays financial, it should be specific, transparent, and tied to recovery-supporting conditions.",
    firstMoves: [
      "Pause any cash transfer long enough to decide what consequence it would remove.",
      "Shift from open-ended rescue to concrete support tied to treatment, food, transport, or safety.",
      "Write down the financial boundary before the next urgent call so guilt does not make the decision for you.",
    ],
    categories: ["Financial Enabling", "Enabling", "Boundaries", "Family Support"],
    featuredSlugs: [
      "should-i-give-money-to-someone-with-addiction",
      "paying-rent-for-addicted-adult-child",
      "financial-boundaries-with-addiction",
      "when-helping-with-bills-becomes-enabling",
    ],
    primaryCta: { label: "Take the helping vs enabling assessment", href: "/helping-or-enabling" },
    secondaryCta: { label: "Request guidance from Matt", href: "/work-with-matt" },
    searchIntent: "Families deciding whether to give money, pay bills, cover rent, or set financial boundaries with a loved one struggling with addiction.",
    sponsorCategory: "Treatment navigation, family recovery coaching, intervention services, sober living, financial wellness, and recovery-aligned family support.",
    keyQuestions: [
      "Should I give money to someone with addiction?",
      "Should I keep paying rent for my addicted adult child?",
      "How do I set financial boundaries with addiction?",
      "When does helping with bills become enabling?",
    ],
    guideSections: [
      {
        heading: "Money is where love and fear collide",
        body: "Financial enabling is one of the hardest patterns for families to change because the requests often sound practical. Rent, groceries, gas, a phone bill, a court fine, or one more repair can all feel urgent. But when the family repeatedly absorbs the cost of active addiction, money can become the structure that protects the pattern from consequences.",
      },
      {
        heading: "Before you pay another bill",
        body: "When a bill is overdue, it can feel as though you have to answer on the spot. Think back to the last time you covered it. What changed afterward? Who has been paying it since then?",
      },
      {
        heading: "How to answer a request for cash",
        body: "Try putting both the limit and the help you can offer into words: “I’m not sending cash. I can bring groceries over this week.” Choose something you can follow through on, and let the rest of the family know what you agreed to.",
      },
    ],
  },
  {
    slug: "treatment-resistance",
    title: "Treatment resistance: what families can do when help is refused",
    shortTitle: "Treatment Resistance",
    description: "Guidance for families facing rehab refusal, denied addiction problems, repeated broken promises, and the question of when intervention becomes necessary.",
    intro: "This hub is for families who know their loved one needs help but keep hearing no, not yet, I can handle it, or you are overreacting.",
    bestFor: "Best when conversations about treatment keep failing and the family needs a calmer, more structured next move.",
    directAnswer: "Do not make the family plan depend on your loved one saying yes today. Families can still align boundaries, stop rescue patterns, prepare treatment options, and decide whether intervention guidance is needed.",
    firstMoves: [
      "Stop repeating the same argument and document what has already been tried.",
      "Prepare one or two real treatment options before the next conversation.",
      "Decide what the family will change if refusal continues instead of waiting for a better promise.",
    ],
    categories: ["Treatment Resistance", "Intervention", "Family Support", "Boundaries"],
    featuredSlugs: [
      "what-to-do-when-someone-refuses-rehab",
      "loved-one-refuses-addiction-treatment",
      "how-to-talk-to-someone-who-needs-treatment",
      "when-is-an-addiction-intervention-necessary",
      "addiction-treatment-refusal-family-plan",
    ],
    primaryCta: { label: "Request guidance from Matt", href: "/work-with-matt" },
    secondaryCta: { label: "Read the intervention guide", href: "/topic-hubs/intervention" },
    searchIntent: "Families searching for what to do when a loved one refuses rehab, denies the problem, avoids assessment, or rejects addiction treatment.",
    sponsorCategory: "Intervention services, treatment navigation, detox and assessment providers, family recovery coaching, and ethical treatment programs.",
    keyQuestions: [
      "What do I do when someone refuses rehab?",
      "How do I talk to someone who needs addiction treatment?",
      "When is an addiction intervention necessary?",
      "What family plan should we make if treatment is refused?",
    ],
    guideSections: [
      {
        heading: "Refusal does not mean the family is out of moves",
        body: "Treatment resistance often makes families feel powerless because they cannot force an adult to accept help. But the family can still change the structure around the addiction. It can stop rescuing, align boundaries, prepare real treatment options, and use professional guidance before the next crisis decides for everyone.",
      },
      {
        heading: "When you hear “I can handle it”",
        body: "It hurts to hear another no, especially if you thought your loved one was ready. You don’t have to repeat every argument you’ve already had. You might say, “I hear you. I’m still worried, and I’m willing to help you make the call if you change your mind.”",
      },
      {
        heading: "Plan for either answer",
        body: "If your loved one says yes, who will help them contact a treatment program? If they say no, what will your family do differently this time? If you’re unsure when to involve a professional, the intervention guide is a place to start.",
      },
    ],
  },
  {
    slug: "after-treatment",
    title: "After treatment: how families support recovery without rebuilding the old pattern",
    shortTitle: "After Treatment",
    description: "A practical hub for families navigating the first weeks after rehab, post-treatment boundaries, relapse response, and household rules.",
    intro: "This hub is for families whose loved one is coming home from treatment, rebuilding trust, facing early recovery risk, or trying to respond wisely after relapse.",
    bestFor: "Best when the crisis is quieter but the family still needs structure, support, and clear limits.",
    categories: ["After Treatment", "Recovery", "Boundaries", "Family Support"],
    featuredSlugs: [
      "how-to-support-someone-after-rehab",
      "boundaries-after-rehab",
      "what-to-do-after-relapse",
      "family-rules-after-addiction-treatment",
    ],
    primaryCta: { label: "Build stronger boundaries", href: "/boundaries-course" },
    secondaryCta: { label: "Request guidance from Matt", href: "/work-with-matt" },
    searchIntent: "Families searching for how to support someone after rehab, what rules to set after treatment, how to handle relapse, and how to avoid enabling in early recovery.",
    sponsorCategory: "Aftercare providers, sober living, outpatient programs, recovery coaching, family support, relapse prevention, and recovery technology.",
    keyQuestions: [
      "How do I support someone after rehab without enabling?",
      "What boundaries should families set after rehab?",
      "What should we do after relapse?",
      "What family rules help after addiction treatment?",
    ],
    guideSections: [
      {
        heading: "After treatment is a transition, not a finish line",
        body: "Families often expect treatment discharge to bring relief, but the return-home period can be one of the most delicate points in recovery. The person is trying to practice new tools, and the family is trying not to fall back into old roles. This hub gives that transition a clearer structure.",
      },
      {
        heading: "Talk through the first evening home",
        body: "You may be relieved to have your loved one home and nervous about what comes next. Start with ordinary details. Who needs a ride tomorrow? What house rules still apply? What would your loved one like to handle on their own?",
      },
      {
        heading: "Agree on what support looks like",
        body: "Offering a ride to an appointment is different from taking charge of every appointment. Write down what each of you has agreed to do, including who you’ll turn to for help if there’s a relapse.",
      },
    ],
  },
  {
    slug: "spouse-partner-addiction",
    title: "Spouse or partner addiction: how to protect love, safety, and reality",
    shortTitle: "Spouse or Partner Addiction",
    description: "Guidance for partners living with addiction in the home, setting boundaries, protecting children, and deciding what safety and recovery require.",
    intro: "This hub is for husbands, wives, and partners trying to stay grounded when addiction has entered the relationship, the home, the finances, or the parenting system.",
    bestFor: "Best when you are asking how to love someone without surrendering your safety, children, money, or sense of reality.",
    directAnswer: "Spouse boundaries should protect safety, truth, money, children, and emotional stability. The goal is not to control your partner. The goal is to stop adapting your whole household around the addiction.",
    firstMoves: [
      "Name the concrete impacts on money, parenting, sleep, trust, and emotional safety.",
      "Choose one boundary that defines what you will do if the pattern continues.",
      "Get support before the next confrontation if you keep collapsing under guilt, fear, or minimization.",
    ],
    categories: ["Spouse or Partner Addiction", "Relationships", "Boundaries", "Family Support"],
    featuredSlugs: [
      "living-with-an-alcoholic-spouse",
      "boundaries-with-addicted-spouse",
      "should-i-leave-someone-with-addiction",
      "protecting-children-from-spouse-addiction",
    ],
    primaryCta: { label: "Build stronger boundaries", href: "/boundaries-course" },
    secondaryCta: { label: "Request guidance from Matt", href: "/work-with-matt" },
    searchIntent: "Spouses and partners searching for help with an addicted husband, wife, boyfriend, girlfriend, or co-parent while weighing safety, children, boundaries, and treatment.",
    sponsorCategory: "Family therapy, partner support, treatment navigation, intervention services, domestic safety resources, recovery coaching, and family education.",
    keyQuestions: [
      "What do I do if I am living with an alcoholic spouse?",
      "How do I set boundaries with an addicted husband or wife?",
      "Should I leave someone with addiction?",
      "How do I protect children from a spouse's addiction?",
    ],
    guideSections: [
      {
        heading: "Partner addiction turns love into a household system",
        body: "When addiction affects a spouse or partner, the impact moves through money, sleep, parenting, intimacy, transportation, trust, and emotional safety. The non-addicted partner is often forced into crisis management while still trying to preserve the relationship. This hub gives that person a clearer place to stand.",
      },
      {
        heading: "What has changed for you and the children?",
        body: "Maybe you’ve taken over every school pickup or started checking the bank balance before buying groceries. Those changes matter, even if your partner sees things differently.",
      },
      {
        heading: "When you’re unsure about staying or leaving",
        body: "You can ask for support before you know what you want to do about the relationship. Start with what you and your children need to be safe. If fear or pressure makes it hard to hold a limit, get support before the next confrontation.",
      },
    ],
  },
  {
    slug: "enabling",
    title: "Enabling: when helping starts protecting the problem",
    shortTitle: "Enabling",
    description: "Understand the patterns that make families feel helpful while quietly protecting addiction from consequences.",
    intro: "This hub is for families who keep helping, rescuing, smoothing things over, or taking responsibility for what is not theirs to carry.",
    bestFor: "Best when you keep wondering whether your support is helping or making the pattern worse.",
    categories: ["Enabling", "Codependency", "Family Dynamics"],
    featuredSlugs: [
      "hidden-role-enabling-addiction",
      "helping-starts-hurting-enabling-addiction",
      "enabling-vs-helping-stop-enabling-support-real-recovery",
      "support-recovery-without-enabling",
    ],
    primaryCta: { label: "Take the helping vs enabling assessment", href: "/helping-or-enabling" },
    secondaryCta: { label: "Read the family support guide", href: "/family-support-guide" },
    searchIntent: "Families who suspect their help has turned into rescue, protection, or consequence-removal.",
    sponsorCategory: "Family addiction education, coaching, treatment navigation, and ethical recovery support.",
    keyQuestions: [
      "Am I helping or enabling my loved one?",
      "Should I keep paying bills, rent, legal fees, or phone costs?",
      "How do I stop rescuing without abandoning someone I love?",
      "What does support look like when addiction is still active?",
    ],
    guideSections: [
      {
        heading: "What enabling usually looks like at home",
        body: "Enabling rarely starts as a bad decision. It usually begins as love under pressure: covering one bill, smoothing over one crisis, answering one late-night call, or protecting the family from one more frightening consequence. Over time, the pattern stops being temporary help and becomes part of the family system. This hub helps readers spot that shift without shaming the person who has been trying to hold everything together.",
      },
      {
        heading: "Think about the last time you stepped in",
        body: "Maybe you called in sick for someone you love because you were afraid they’d lose their job. What part of that call belonged to them? Asking that question doesn’t mean you were wrong to care.",
      },
      {
        heading: "How to care without taking over",
        body: "You might say, “I’ll listen while you work out what to say, but I won’t call your boss for you.” The helping-versus-enabling assessment and family support guide can help you sort through other examples. If your family feels stuck or unsafe, you can also ask for private guidance.",
      },
    ],
  },
  {
    slug: "boundaries",
    title: "Boundaries: clear limits that hold up under stress",
    shortTitle: "Boundaries",
    description: "Learn how to set clearer boundaries, follow through, and stop collapsing under guilt, fear, or emotional pressure.",
    intro: "This hub is for families who know they need stronger limits but keep getting pulled back into negotiation, rescuing, or second-guessing.",
    bestFor: "Best when your loved one keeps crossing lines and you are tired of repeating yourself.",
    categories: ["Boundaries", "Enabling", "Family Dynamics"],
    featuredSlugs: [
      "what-to-do-when-addicted-loved-one-breaks-boundaries",
      "how-to-set-boundaries-with-addicted-loved-one",
      "maintaining-boundaries-addicted-loved-one",
      "how-to-communicate-boundaries-addicted-loved-one",
    ],
    primaryCta: { label: "Start the free boundaries course", href: "/boundaries-course" },
    secondaryCta: { label: "Take the assessment first", href: "/helping-or-enabling" },
    searchIntent: "Families trying to set limits with someone who keeps pushing, bargaining, relapsing, or escalating.",
    sponsorCategory: "Boundary coaching, family therapy, family recovery programs, intervention support, and treatment-adjacent education.",
    keyQuestions: [
      "How do I set boundaries with an addicted loved one?",
      "What do I do when my boundary gets broken?",
      "Are boundaries selfish when someone is struggling?",
      "How do I hold a boundary when guilt hits?",
    ],
    guideSections: [
      {
        heading: "Boundaries are about your behavior, not control",
        body: "Families often arrive here believing a boundary means getting their loved one to stop using, stop lying, stop disappearing, or stop hurting people. That framing creates constant failure because the family cannot directly control another person's choices. A usable boundary describes what the family member will do, what they will not do, and what changes when the line is crossed.",
      },
      {
        heading: "What to say when the bargaining starts",
        body: "“I know you’re worried about rent. I’m not able to pay it again.” If the request comes up a second time, you can repeat the same answer without finding a new reason to justify it.",
      },
      {
        heading: "Choose a limit you can keep",
        body: "Think about a decision you face often, like lending money or making excuses for a missed shift. Write down what you’ll say and what you’ll do if the pressure continues. The free boundaries course gives you a way to practice.",
      },
    ],
  },
  {
    slug: "codependency",
    title: "Codependency: when love gets fused with fear and over-responsibility",
    shortTitle: "Codependency",
    description: "See how codependency forms, why it feels like love, and how to recover your footing without abandoning your loved one.",
    intro: "This hub is for family members whose lives have become organized around monitoring, fixing, or emotionally managing someone else.",
    bestFor: "Best when exhaustion, guilt, hypervigilance, and over-functioning have become normal.",
    directAnswer: "Codependency in addiction families is over-responsibility for another person's emotions, choices, or recovery. It often feels like love, but it slowly pulls your identity, peace, and decision-making into the addiction.",
    firstMoves: [
      "Notice where your day is organized around monitoring, fixing, or preventing someone else's consequences.",
      "Separate care and contact from over-functioning, emotional rescue, and constant checking.",
      "Move from identity recognition into one practical boundary or support change you can hold this week.",
    ],
    categories: ["Codependency", "Enabling", "Self-Worth", "Family Dynamics"],
    featuredSlugs: [
      "when-codependency-feels-like-love",
      "how-codependency-develops-addiction-families",
      "codependency-responsibility-trap-addiction-families",
      "breaking-codependency-cycle-addiction",
    ],
    primaryCta: { label: "Read the family support guide", href: "/family-support-guide" },
    secondaryCta: { label: "Get practical guidance by email", href: "/#newsletter" },
    searchIntent: "Readers who feel over-responsible, exhausted, emotionally fused, or unable to stop monitoring someone else's addiction.",
    sponsorCategory: "Family systems therapy, codependency support, recovery coaching, books, courses, and educational programs.",
    keyQuestions: [
      "Am I codependent with my addicted loved one?",
      "Why do I feel responsible for their choices?",
      "How do I stop over-functioning for someone in addiction?",
      "Can I detach without becoming cold or abandoning them?",
    ],
    guideSections: [
      {
        heading: "Codependency is often a survival strategy",
        body: "Codependency is easy to misunderstand. Most families do not become over-involved because they are weak or controlling. They become over-involved because addiction creates fear, unpredictability, and emotional emergencies that reward constant vigilance. You can understand why you started keeping watch and still notice what it’s costing you.",
      },
      {
        heading: "What have you put on hold?",
        body: "When did you last make plans without checking first to see how your loved one was doing? Think of one thing you miss, even if it’s as simple as having coffee with a friend without watching your phone.",
      },
      {
        heading: "What detachment with love can sound like",
        body: "“I care about you, and I want to hear how it went. I’m going to let you make that call.” If stepping back feels uncomfortable, the family support guide is a place to look for support for yourself, too.",
      },
    ],
  },
  {
    slug: "family-dynamics",
    title: "Family dynamics: the system around addiction",
    shortTitle: "Family Dynamics",
    description: "Understand how addiction reshapes roles, communication, emotional balance, and decision-making across the whole family.",
    intro: "This hub is for families who can feel the whole house bending around addiction but do not yet have language for the pattern.",
    bestFor: "Best when everything feels confusing, emotionally loaded, and harder to explain than it should be.",
    categories: ["Family Dynamics", "Recovery", "Mental Health"],
    featuredSlugs: [
      "family-trauma-after-addiction",
      "addiction-changes-family-communication",
      "8-stages-family-addiction-journey",
      "what-happens-in-addiction-treatment-families",
    ],
    primaryCta: { label: "Start here", href: "/start-here" },
    secondaryCta: { label: "Read all family dynamics articles", href: "/category/family-dynamics" },
    searchIntent: "Families who feel the whole household has reorganized around addiction but cannot yet name the pattern.",
    sponsorCategory: "Family education, family therapy, treatment programs with family tracks, and recovery support services.",
    keyQuestions: [
      "How does addiction affect the whole family?",
      "Why does our home feel organized around one person's addiction?",
      "How do family roles change around substance use?",
      "What should the family work on while someone is in treatment?",
      "What if the other house is running a different plan?",
    ],
    guideSections: [
      {
        heading: "Addiction changes the whole system",
        body: "Families often arrive thinking the problem belongs only to the person using substances. In reality, addiction changes communication, trust, money, parenting, sleep, emotional safety, and decision-making across the household. This hub gives readers a system-level lens without making them responsible for causing the addiction.",
      },
      {
        heading: "When family members respond differently",
        body: "One parent says no to a loan. The other quietly sends money because they’re afraid of what might happen. Before deciding who was right, ask each other, “What were you worried would happen if we said no?”",
      },
      {
        heading: "Find one decision you can share",
        body: "If you’re unsure where to begin, try Start Here or the family support guide. You can also talk through a recurring disagreement with Sober Helpline. If the risk is escalating, consider asking for professional guidance about intervention.",
      },
    ],
  },
  {
    slug: "intervention",
    title: "Intervention guidance: when waiting is no longer a plan",
    shortTitle: "Intervention",
    description: "Understand when professional intervention guidance may be appropriate, what families should prepare, and how to move from fear to a structured plan.",
    intro: "This hub is for families facing treatment refusal, escalating risk, repeated relapse, or the painful sense that every informal strategy has already been tried.",
    bestFor: "Best when your family is afraid of what happens next and needs a plan before the next crisis.",
    categories: ["Intervention", "Treatment Resistance", "Family Support", "Boundaries"],
    featuredSlugs: [
      "how-to-plan-an-addiction-intervention",
      "what-to-say-in-addiction-intervention",
      "addiction-intervention-letter-examples",
      "family-intervention-for-alcoholism",
      "what-happens-after-an-intervention",
    ],
    primaryCta: { label: "Request guidance from Matt", href: "/work-with-matt" },
    secondaryCta: { label: "Read signs you may need help", href: "/professional-guidance-signs" },
    searchIntent: "Families facing treatment refusal, dangerous escalation, repeated relapse, or a sense that informal conversations are no longer enough.",
    sponsorCategory: "Ethical intervention services, treatment navigation, family coaching, and treatment programs.",
    keyQuestions: [
      "When is it time for a professional intervention?",
      "How do we plan an addiction intervention?",
      "What should we say in an intervention?",
      "What do we do if someone refuses addiction treatment?",
      "What happens after an intervention?",
    ],
    guideSections: [
      {
        heading: "What if we make things worse?",
        body: "It’s understandable to worry about saying the wrong thing. You can ask for private guidance about rising risk or repeated treatment refusal before deciding whether to plan an intervention.",
      },
      {
        heading: "What to bring to a conversation with a professional",
        body: "Think about the last time your family offered help. What did you say? How did your loved one respond? If the same conversation keeps ending in an argument, you can ask Freedom Interventions what a more structured conversation would involve.",
      },
      {
        heading: "Think beyond the conversation",
        body: "The guides below cover planning, choosing your words, writing a letter, and talking about drinking. As you prepare, consider what help you can offer if your loved one accepts treatment and what your family will do if they decline.",
      },
    ],
  },
  {
    slug: "alcoholic-family-member",
    title: "Alcoholic family member: what families can do when drinking runs the home",
    shortTitle: "Alcoholic Family Member",
    description: "A practical hub for families dealing with alcoholism, denial, high-functioning drinking, child safety, and alcohol-specific enabling.",
    intro: "This hub is for spouses, parents, adult children, and relatives trying to understand when alcohol has moved from a private habit into a family system.",
    bestFor: "Best when alcohol is legal, normalized, or hidden behind functioning, but the family is still being harmed.",
    categories: ["Alcoholic Family Member", "Addiction", "Boundaries", "Family Support"],
    featuredSlugs: [
      "how-to-help-an-alcoholic-who-doesnt-want-help",
      "how-to-stop-enabling-an-alcoholic",
      "high-functioning-alcoholic-family-signs",
      "alcoholic-parent-boundaries",
      "drinking-around-kids-unsafe",
    ],
    primaryCta: { label: "Take the helping vs enabling assessment", href: "/helping-or-enabling" },
    secondaryCta: { label: "Request guidance from Matt", href: "/work-with-matt" },
    searchIntent: "Families searching for help with an alcoholic spouse, parent, adult child, or high-functioning drinker who denies the problem or refuses treatment.",
    sponsorCategory: "Alcohol treatment programs, family recovery education, outpatient care, detox assessment, intervention services, and family coaching.",
    keyQuestions: [
      "How do I help an alcoholic who does not want help?",
      "How do I stop enabling an alcoholic?",
      "What are signs of a high-functioning alcoholic?",
      "When does drinking around children become unsafe?",
    ],
    guideSections: [
      {
        heading: "Alcohol often hides in plain sight",
        body: "Alcohol is legal, social, and easy to normalize. Families may wait too long because the person still works, pays bills, or appears fine in public. This hub helps readers focus on impact, safety, and repeated harm instead of arguing over whether the label fits.",
      },
      {
        heading: "When others don’t see what you see",
        body: "You might hear, “But they never miss work,” while you’re the one changing plans because of their drinking. You can talk about a missed pickup or a broken promise without having to agree on what to call the drinking.",
      },
      {
        heading: "Start with the decision in front of you",
        body: "If you’re covering for someone who drinks, start with the guide on enabling. If you’re worried about how drinking affects parenting, look at the guidance on protecting children. You can seek support for yourself even if your loved one refuses help.",
      },
    ],
  },
  {
    slug: "crisis-and-safety",
    title: "Crisis and safety: what families should do when addiction becomes dangerous",
    shortTitle: "Crisis and Safety",
    description: "Safety-first guidance for families facing unsafe homes, drug use in the house, theft, threats, violence, impaired driving, or crisis uncertainty.",
    intro: "This hub is for families who are no longer dealing only with worry. Something about the home, the behavior, or the risk level has become unsafe.",
    bestFor: "Best when you need to know what to do first, who to call, and how to stop treating danger like a normal family conflict.",
    categories: ["Crisis and Safety", "Family Support", "Boundaries", "Intervention"],
    featuredSlugs: [
      "addiction-makes-home-unsafe",
      "loved-one-using-drugs-in-my-house",
      "addicted-loved-one-stealing-from-you",
      "addiction-threats-violence-home",
      "when-to-call-911-crisis-line-treatment-interventionist",
    ],
    primaryCta: { label: "Request guidance from Matt", href: "/work-with-matt" },
    secondaryCta: { label: "Read intervention guidance", href: "/topic-hubs/intervention" },
    searchIntent: "Families searching during urgent addiction-related situations involving unsafe housing, theft, threats, violence, drug use in the home, overdose risk, or uncertainty about who to call.",
    sponsorCategory: "Crisis support, intervention services, treatment navigation, family safety resources, detox, and recovery support.",
    keyQuestions: [
      "What do I do when addiction makes home unsafe?",
      "What if my loved one is using drugs in my house?",
      "What if an addicted loved one steals from me?",
      "Should I call 911, 988, treatment, or an interventionist?",
    ],
    guideSections: [
      {
        heading: "Safety comes before persuasion",
        body: "Families often try to talk their way through situations that have already become dangerous. This hub makes the first question clearer: is anyone in immediate danger? If so, the next step is emergency or crisis support, not another family debate.",
      },
      {
        heading: "When something happens at home",
        body: "Finding drugs in the house, discovering theft, or hearing a threat can leave you shaken. You don’t have to settle a disagreement about what happened before asking for help. If anyone is in immediate danger, seek emergency help first.",
      },
      {
        heading: "Who can help if the situation is getting worse?",
        body: "In an emergency, contact emergency services. If the situation is getting worse but it’s not an emergency, you can talk with Sober Helpline, Matt, or Freedom Interventions about what’s happening at home and what to do next.",
      },
    ],
  },
  {
    slug: "recovery",
    title: "Recovery: what real support looks like after crisis and during change",
    shortTitle: "Recovery",
    description: "Learn how to support recovery without trying to control it, and how to respond more wisely during treatment, early sobriety, and relapse risk.",
    intro: "This hub is for families trying to stay helpful after treatment starts, during early recovery, or after repeated cycles of hope and disappointment.",
    bestFor: "Best when you are asking what support should look like now, not just what went wrong before.",
    categories: ["Recovery", "Addiction", "Boundaries"],
    featuredSlugs: [
      "support-recovery-without-enabling",
      "what-happens-in-addiction-treatment-families",
      "rebuilding-trust-addicted-loved-one-recovery",
      "sobriety-feels-worse-before-better",
    ],
    primaryCta: { label: "Read the family support guide", href: "/family-support-guide" },
    secondaryCta: { label: "Browse recovery articles", href: "/category/recovery" },
    searchIntent: "Families trying to support treatment, early sobriety, relapse response, aftercare, and trust rebuilding without returning to old enabling patterns.",
    sponsorCategory: "Aftercare services, sober living, outpatient care, family recovery programs, recovery coaching, and recovery technology.",
    keyQuestions: [
      "How do I support someone after rehab without enabling?",
      "What should the family do after relapse?",
      "How do we rebuild trust after addiction?",
      "What boundaries matter in early recovery?",
    ],
    guideSections: [
      {
        heading: "Recovery support is different from addiction management",
        body: "Families often breathe out when treatment starts and then quietly recreate the same monitoring patterns in early recovery. Support is not surveillance. It is structure, encouragement, honest communication, and a willingness to let the recovering person carry appropriate responsibility.",
      },
      {
        heading: "How much help does your loved one want?",
        body: "If you’re looking at aftercare, sober living, or outpatient support together, ask, “Would you like me to help compare the options or just listen while you think them through?” Sponsorship does not imply clinical endorsement.",
      },
      {
        heading: "How to check in without taking over",
        body: "Agree on what you’ll share about appointments and how often you’ll check in. If you use a tool like Family Bridge, talk about what each of you wants to keep track of. You can also reach out to Sober Helpline for your own support between crises.",
      },
    ],
  },
];
