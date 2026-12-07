import { withOwnedUtm } from "../lib/ownedLinks";

/**
 * Regional intervention service pages: a western-U.S. hub plus one page per
 * state. Matt Brown is based in Oregon and travels in person to families in
 * these states; intervention requests are handled by Freedom Interventions.
 *
 * State facts (laws, helplines, naloxone access) are sourced from official
 * pages and dated. Re-check them when `FACTS_REVIEWED` gets old: families may
 * act on them.
 */

export const FACTS_REVIEWED = "December 2026";
export const INTERVENTION_HUB_PATH = "/intervention-services";

export interface SourceLink {
  label: string;
  url: string;
}

export interface SourcedFact {
  title: string;
  summary: string;
  sources: SourceLink[];
}

export interface StateResource {
  label: string;
  url: string;
  description: string;
}

export interface WesternState {
  slug: string;
  name: string;
  abbr: string;
  /** Largest cities/metros, for the service-area copy. */
  metros: string[];
  /** One or two state-specific sentences about how Matt reaches families there. */
  travel: string;
  /** What families in this state should know before an intervention (sourced). */
  facts: SourcedFact[];
  /** State or statewide family-support resources (verified to exist). */
  resources: StateResource[];
  faqs: { question: string; answer: string }[];
}

export const freedomBookingUrl = (content: string) =>
  withOwnedUtm("https://freedominterventions.com/book-intervention-consultation#booking", {
    medium: "intervention_service_area",
    campaign: "western_us_interventions",
    content,
  });

export const hubProcess = [
  {
    title: "A private consultation first",
    body: "You describe what is happening: substances, safety concerns, treatment history, who is involved, and what has already been tried. The first question is whether an intervention is the right level of help at all, or whether coaching and preparation fit better.",
  },
  {
    title: "Family preparation",
    body: "The family gets aligned before anyone talks to your loved one: who will be there, what each person will say, which boundaries everyone will hold, and what treatment option will be offered if the answer is yes.",
  },
  {
    title: "Matt travels to you",
    body: "Matt is based in Oregon and travels in person to families across the western United States, so the intervention happens where your family is instead of over a video call.",
  },
  {
    title: "A plan for yes, and for no",
    body: "An intervention is not a guarantee. The family leaves with a clear next step either way: a treatment path if your loved one accepts, and consistent boundaries if they do not yet.",
  },
] as const;

export const hubFaqs = [
  {
    question: "Who provides in-person addiction interventions in the western United States?",
    answer:
      "Matt Brown is a professional interventionist based in Oregon who has worked with families affected by addiction since 2004. He travels in person to families in Washington, Oregon, California, Idaho, Nevada, Arizona, Utah, Montana, Wyoming, Colorado and New Mexico. Intervention requests are handled through Freedom Interventions.",
  },
  {
    question: "Does the interventionist travel to our home?",
    answer:
      "Yes. Matt travels in person to the family's location in any of the eleven western states listed on this page. Planning and family preparation happen before the intervention day.",
  },
  {
    question: "What if our loved one says no?",
    answer:
      "An intervention cannot guarantee that someone accepts treatment. Preparation includes what the family will do if the answer is no, so the family keeps consistent boundaries instead of going back to rescuing.",
  },
  {
    question: "How do we start?",
    answer:
      "Book a private intervention consultation with Freedom Interventions. You will talk through what is happening and whether an intervention, coaching, or treatment planning fits your family.",
  },
  {
    question: "Is this a crisis service?",
    answer:
      "No. If someone is in immediate danger, call 911. If there is suicidal thinking or a threat of self-harm, call or text 988, the Suicide & Crisis Lifeline.",
  },
] as const;

export const westernStates: WesternState[] = [];

export const getWesternState = (slug?: string) => westernStates.find((state) => state.slug === slug);

export const westernStatePaths = () => westernStates.map((state) => `${INTERVENTION_HUB_PATH}/${state.slug}`);
