import { withOwnedUtm } from "../lib/ownedLinks";
import { metroPages, nationalStates, westernProvinces } from "./serviceLocationsData";

/**
 * Regional intervention service pages: a hub plus one page per western state
 * and Western Canadian province, and metro pages under /family-addiction-help.
 * Matt Brown is based in Oregon and travels in person to families across the
 * U.S. and Western Canada; intervention requests go to Freedom Interventions.
 *
 * State facts (laws, helplines, naloxone access) are sourced from official
 * pages and dated. Re-check them when `FACTS_REVIEWED` gets old: families may
 * act on them.
 */

export const FACTS_REVIEWED = "December 2026";
export const INTERVENTION_HUB_PATH = "/intervention-services";
export const FAMILY_HELP_HUB_PATH = "/family-addiction-help";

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

export interface Helpline {
  label: string;
  number: string;
}

export interface WesternState {
  slug: string;
  name: string;
  abbr: string;
  /** Defaults to "US". Canadian provinces use "CA". */
  country?: "US" | "CA";
  /** Official phone lines, shown as a list (optional). */
  helplines?: Helpline[];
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

/** A major metro page at /family-addiction-help/:slug. */
export interface MetroPage {
  slug: string;
  name: string;
  country: "US" | "CA";
  /** west = one of the 11 western states; canada = Western Canada; national = elsewhere in the U.S. */
  group: "west" | "canada" | "national";
  regionName: string;
  regionAbbr: string;
  /** Set when the state/province has its own page under /intervention-services. */
  regionSlug?: string;
  area: string;
  nearby: string[];
  localFacts: SourcedFact[];
  /** State law and helpline facts, for metros whose state has no page of its own. */
  regionFacts: SourcedFact[];
  helplines: Helpline[];
  resources: StateResource[];
  lawFaq?: { question: string; answer: string };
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
    body: "Matt is based in Oregon and travels in person to families across the United States and Western Canada, so the intervention happens where your family is instead of over a video call.",
  },
  {
    title: "A plan for yes, and for no",
    body: "An intervention is not a guarantee. The family leaves with a clear next step either way: a treatment path if your loved one accepts, and consistent boundaries if they do not yet.",
  },
] as const;

export const hubFaqs = [
  {
    question: "Who provides in-person addiction interventions in the western United States and Western Canada?",
    answer:
      "Matt Brown is a professional interventionist based in Oregon who has worked with families affected by addiction since 2004. He travels in person to families throughout the western United States (Washington, Oregon, California, Idaho, Nevada, Arizona, Utah, Montana, Wyoming, Colorado and New Mexico), to British Columbia, Alberta, Saskatchewan and Manitoba, and to families anywhere else in the U.S. Intervention requests are handled through Freedom Interventions.",
  },
  {
    question: "Does the interventionist travel to our home?",
    answer:
      "Yes. Matt travels in person to the family's location anywhere in the United States and in Western Canada. Planning and family preparation happen before the intervention day, and family coaching is available online wherever you live.",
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

// Ordered roughly from the Pacific Northwest home base outward.
export const westernStates: WesternState[] = [
  {
    slug: "oregon",
    name: "Oregon",
    abbr: "OR",
    metros: ["Portland", "Salem", "Eugene-Springfield", "Bend", "Medford", "Corvallis"],
    travel:
      "Oregon is Matt Brown's home base. He meets families in person across the state, from Portland, Salem and Eugene to Bend, Medford and the coast, to prepare the family and lead the intervention.",
    facts: [
      {
        title: "Oregon cannot commit someone for addiction alone",
        summary:
          "Oregon's civil commitment law (ORS chapter 426) is for a person with a mental disorder. Substance use alone is not a basis for commitment, and bills to add it have not passed; commitment is possible only if a qualifying mental disorder is also present. A 2025 law (HB 2005) broadened the mental-illness standard but did not add addiction. For most Oregon families, a voluntary, well-prepared intervention is the realistic path to treatment.",
        sources: [
          { label: "Oregon Health Authority: civil commitment", url: "https://www.oregon.gov/oha/bh/adults/pages/civil-commitment.aspx" },
          { label: "LAPPA 50-state review (2024)", url: "https://legislativeanalysis.org/wp-content/uploads/2024/12/Involuntary-Commitment-of-Those-with-Substance-Use-Disorders.pdf" },
        ],
      },
      {
        title: "Oregon Alcohol & Drug Helpline",
        summary:
          "The Oregon Alcohol & Drug Helpline, run by Lines for Life, answers 24/7 at 1-800-923-4357 with support and referrals to treatment and peer support, for the person using and for their family.",
        sources: [
          { label: "Lines for Life: get help", url: "https://www.linesforlife.org/get-help-now/" },
          { label: "OHA: get help", url: "https://www.oregon.gov/oha/HSD/AMH/pages/get-help.aspx" },
        ],
      },
      {
        title: "After Measure 110: possession is a crime again",
        summary:
          "Measure 110 (2020) decriminalized personal drug possession. HB 4002, signed in April 2024, made possession a misdemeanor again from September 1, 2024, and encourages police and prosecutors to send people to deflection and treatment programs.",
        sources: [{ label: "OPB: Oregon recriminalizes possession", url: "https://www.opb.org/article/2024/04/01/drug-possession-oregon-kotek-sign-bill/" }],
      },
      {
        title: "Naloxone without a prescription",
        summary:
          "The Oregon Health Authority's statewide standing order lets anyone get naloxone from a pharmacist without an individual prescription, and Narcan is also sold over the counter.",
        sources: [{ label: "OHA: reverse an overdose", url: "https://www.oregon.gov/oha/PH/PREVENTIONWELLNESS/SUBSTANCEUSE/OPIOIDS/Pages/ReverseOverdose.aspx" }],
      },
    ],
    resources: [
      { label: "NAMI Oregon", url: "https://namior.org", description: "Free family classes and support groups through county affiliates." },
      { label: "Al-Anon meeting finder", url: "https://al-anon.org/al-anon-meetings/find-an-al-anon-meeting/", description: "In-person and online meetings for families affected by someone's drinking." },
    ],
    faqs: [
      {
        question: "Is there a professional interventionist in Oregon?",
        answer:
          "Yes. Matt Brown is a professional interventionist based in Oregon who has worked with families since 2004. He meets families in person anywhere in the state, including Portland, Salem, Eugene, Bend and Medford. Requests start with a private consultation through Freedom Interventions.",
      },
      {
        question: "Can I force a family member into rehab in Oregon?",
        answer:
          "Generally no. Oregon's civil commitment law covers mental disorders, and substance use alone is not a basis for commitment. That is why preparation matters: a planned intervention gives the family its best chance of a voluntary yes, with consistent boundaries if the answer is no.",
      },
      {
        question: "Who can Oregon families call for help?",
        answer: "The Oregon Alcohol & Drug Helpline (Lines for Life) at 1-800-923-4357, 24/7. In a crisis, call or text 988; for immediate danger, call 911.",
      },
    ],
  },
  {
    slug: "washington",
    name: "Washington",
    abbr: "WA",
    metros: ["Seattle", "Tacoma", "Spokane", "Vancouver", "Tri-Cities", "Bellingham"],
    travel:
      "Matt Brown is based just across the Columbia River in Oregon and travels in person to families throughout Washington, from Seattle, Tacoma and Bellingham to Spokane, the Tri-Cities and Vancouver.",
    facts: [
      {
        title: "Washington can detain someone for addiction, not only mental illness",
        summary:
          "Since Ricky's Law took effect in 2018, Washington's Involuntary Treatment Act (RCW 71.05) covers substance use disorder. A family member can ask the county or regional crisis line for an evaluation by a designated crisis responder, who can detain the person if, because of the disorder, they are likely to cause serious harm or are gravely disabled and will not accept voluntary treatment. If the crisis responder declines, Joel's Law (RCW 71.05.201) lets immediate family petition the superior court directly, within a short deadline. Longer commitment requires a court hearing.",
        sources: [
          { label: "Washington HCA: Ricky's Law", url: "https://www.hca.wa.gov/about-hca/programs-and-initiatives/behavioral-health-and-recovery/ricky-s-law-involuntary-treatment-act" },
          { label: "Washington HCA: Joel's Law fact sheet", url: "https://www.hca.wa.gov/assets/free-or-low-cost/joels-law-fact-sheet.pdf" },
        ],
      },
      {
        title: "Washington Recovery Help Line",
        summary:
          "The Washington Recovery Help Line, 1-866-789-1511, is free, confidential and open 24/7, with support and referrals to local treatment for substance use, problem gambling and mental health. For a crisis that may need an evaluation, call 988 or your county crisis line.",
        sources: [{ label: "Washington Recovery Help Line", url: "https://www.warecoveryhelpline.org" }],
      },
      {
        title: "Possession is a crime again, with diversion",
        summary:
          "After the 2021 State v. Blake decision, Washington's 2023 law (SB 5536) made knowing possession and public use of drugs a gross misdemeanor from July 1, 2023, while encouraging diversion into treatment and recovery programs.",
        sources: [{ label: "SB 5536 bill report", url: "https://lawfilesext.leg.wa.gov/biennium/2023-24/Htm/Bill%20Reports/Senate/5536%20SBA%20WM%2023.htm" }],
      },
      {
        title: "Naloxone without a prescription",
        summary:
          "Washington's statewide standing order works as a prescription for anyone in the state, so pharmacists can dispense naloxone without an individual prescription. Narcan is also sold over the counter.",
        sources: [{ label: "Washington DOH: naloxone standing order", url: "https://doh.wa.gov/about-us/topics-a-z/Naloxone%20Standing%20Order" }],
      },
    ],
    resources: [
      { label: "NAMI Washington", url: "https://www.namiwa.org", description: "Free family education and support groups through local affiliates." },
      { label: "Al-Anon meeting finder", url: "https://al-anon.org/al-anon-meetings/find-an-al-anon-meeting/", description: "In-person and online meetings for families affected by someone's drinking." },
    ],
    faqs: [
      {
        question: "Can an interventionist come to our home in Washington?",
        answer:
          "Yes. Matt Brown, a professional interventionist based in Oregon, travels in person to families throughout Washington, including Seattle, Tacoma, Spokane and Vancouver. Requests start with a private consultation through Freedom Interventions.",
      },
      {
        question: "Can I force my adult child into addiction treatment in Washington?",
        answer:
          "Washington is one of the few states where addiction alone can be a basis for involuntary treatment. Under Ricky's Law, a designated crisis responder can detain someone who is likely to cause serious harm or is gravely disabled because of substance use. If the responder declines, Joel's Law lets immediate family petition the court. Many families prepare a voluntary intervention first and keep these laws as a backstop.",
      },
      {
        question: "What is the Washington Recovery Help Line?",
        answer: "A free, confidential 24/7 line for substance use, gambling and mental health support and referrals: 1-866-789-1511. In a crisis, call or text 988; for immediate danger, call 911.",
      },
    ],
  },
  {
    slug: "california",
    name: "California",
    abbr: "CA",
    metros: ["Los Angeles", "San Diego", "San Francisco Bay Area", "Sacramento", "San Jose", "Inland Empire"],
    travel:
      "Matt Brown travels from Oregon to families across California, from Sacramento, the Bay Area and San Jose to Los Angeles, San Diego and the Inland Empire, to prepare the family and lead the intervention in person.",
    facts: [
      {
        title: "Severe addiction can now count as \"grave disability\"",
        summary:
          "SB 43 (2023) expanded the Lanterman-Petris-Short Act so that a severe substance use disorder that leaves someone unable to provide for food, clothing, shelter, personal safety or necessary medical care can support an involuntary hold or conservatorship. Counties had until January 1, 2026 to implement it. Holds are started by police, mobile crisis teams or designated professionals, not directly by family; families usually reach them through 911 or the county crisis line. CARE Court, which family can petition, does not cover addiction alone.",
        sources: [
          { label: "DHCS: SB 43 FAQs", url: "https://www.dhcs.ca.gov/provgovpart/Documents/SB-43-FAQs.pdf" },
          { label: "California Courts: CARE Act", url: "https://newsroom.courts.ca.gov/care-act" },
        ],
      },
      {
        title: "County substance use access lines",
        summary:
          "California has no single statewide addiction help line. The Department of Health Care Services lists a 24/7 substance use access line for every county, which is the entry point to county and Medi-Cal treatment. In a crisis, call or text 988.",
        sources: [{ label: "DHCS: SUD county access lines", url: "https://www.dhcs.ca.gov/individuals/Pages/SUD_County_Access_Lines.aspx" }],
      },
      {
        title: "Proposition 36 and treatment-mandated felonies",
        summary:
          "Since December 2024, Proposition 36 lets people with two or more prior drug convictions be charged with a \"treatment-mandated felony\" for possessing certain drugs, which can be dismissed if they complete treatment.",
        sources: [{ label: "Judicial Council: Proposition 36 report", url: "https://courts.ca.gov/system/files/legislative-reports/lr-2025-preliminary-proposition-36-court-data.pdf" }],
      },
      {
        title: "Naloxone without a prescription",
        summary:
          "California pharmacists can furnish naloxone without a prescription, and Narcan nasal spray is sold over the counter.",
        sources: [{ label: "CDPH: over-the-counter naloxone", url: "https://www.cdph.ca.gov/Programs/CCDPHP/sapb/Pages/Over-the-Counter-(OTC)-Naloxone.aspx" }],
      },
    ],
    resources: [
      { label: "NAMI California", url: "https://namica.org", description: "Free family education and support through dozens of local affiliates." },
      { label: "Al-Anon meeting finder", url: "https://al-anon.org/al-anon-meetings/find-an-al-anon-meeting/", description: "In-person and online meetings for families affected by someone's drinking." },
    ],
    faqs: [
      {
        question: "Can an interventionist travel to our family in California?",
        answer:
          "Yes. Matt Brown, a professional interventionist based in Oregon, travels in person to families throughout California, including Los Angeles, the Bay Area, San Diego and Sacramento. Requests start with a private consultation through Freedom Interventions.",
      },
      {
        question: "Can a family force someone into addiction treatment in California?",
        answer:
          "Not directly. Under SB 43, a severe substance use disorder that leaves someone unable to meet basic needs can support an involuntary hold, but holds are started by police, crisis teams or designated professionals, and CARE Court does not cover addiction alone. For most families, a prepared, voluntary intervention is the first step.",
      },
      {
        question: "Where do California families find treatment?",
        answer: "Start with your county's 24/7 substance use access line, listed by the Department of Health Care Services. In a crisis, call or text 988; for immediate danger, call 911.",
      },
    ],
  },
  {
    slug: "idaho",
    name: "Idaho",
    abbr: "ID",
    metros: ["Boise", "Nampa-Meridian", "Coeur d'Alene", "Idaho Falls", "Pocatello", "Twin Falls"],
    travel:
      "Matt Brown travels from neighboring Oregon to families across Idaho, from Boise, Meridian and Nampa in the Treasure Valley to Coeur d'Alene, Idaho Falls, Pocatello and Twin Falls.",
    facts: [
      {
        title: "Idaho's involuntary care law is for mental illness",
        summary:
          "Idaho's involuntary care process (Idaho Code Title 66, Chapter 3) applies to people who are mentally ill and likely to injure themselves or others or are gravely disabled. A 50-state review found that substance use qualifies only alongside a co-occurring mental illness, and a 2020 bill to add substance-related disorders did not pass. Ask an Idaho attorney about a specific situation; most families rely on a voluntary intervention.",
        sources: [
          { label: "Idaho Code 66-329", url: "https://legislature.idaho.gov/statutesrules/idstat/Title66/T66CH3/SECT66-329/" },
          { label: "LAPPA 50-state review (2024)", url: "https://legislativeanalysis.org/wp-content/uploads/2024/12/Involuntary-Commitment-of-Those-with-Substance-Use-Disorders.pdf" },
        ],
      },
      {
        title: "Getting treatment in Idaho",
        summary:
          "Idaho's Department of Health and Welfare directs people seeking substance use treatment, including uninsured Idahoans and Medicaid members, to Magellan of Idaho at 1-855-202-0973. Magellan took over the Idaho Behavioral Health Plan in July 2024. For general referrals, dial 211; in a crisis, call or text 988.",
        sources: [
          { label: "IDHW: get help", url: "https://healthandwelfare.idaho.gov/services-programs/behavioral-health/get-help-1" },
          { label: "IDHW: Idaho Behavioral Health Plan", url: "https://healthandwelfare.idaho.gov/newIBHP" },
        ],
      },
      {
        title: "Naloxone without a prescription",
        summary:
          "Idahoans can get naloxone from a pharmacist without a prescription from their own doctor; it is free for Medicaid members, and community organizations often give it out free.",
        sources: [{ label: "IDHW: naloxone information", url: "https://healthandwelfare.idaho.gov/services-programs/behavioral-health/naloxone-information" }],
      },
    ],
    resources: [
      { label: "NAMI Idaho", url: "https://namiidaho.org", description: "Free family classes and support groups through local affiliates." },
      { label: "Al-Anon meeting finder", url: "https://al-anon.org/al-anon-meetings/find-an-al-anon-meeting/", description: "In-person and online meetings for families affected by someone's drinking." },
    ],
    faqs: [
      {
        question: "Does an interventionist serve Idaho?",
        answer:
          "Yes. Matt Brown, a professional interventionist based in neighboring Oregon, travels in person to families across Idaho, including Boise, Meridian, Nampa, Coeur d'Alene and Idaho Falls. Requests start with a private consultation through Freedom Interventions.",
      },
      {
        question: "Can I commit someone for addiction in Idaho?",
        answer:
          "Idaho's involuntary care law is written for mental illness; substance use generally qualifies only with a co-occurring mental illness. A planned, voluntary intervention is the usual path for Idaho families.",
      },
      {
        question: "Who do Idaho families call for treatment help?",
        answer: "Magellan of Idaho at 1-855-202-0973 for substance use services, or 211 for general referrals. In a crisis, call or text 988; for immediate danger, call 911.",
      },
    ],
  },
  {
    slug: "nevada",
    name: "Nevada",
    abbr: "NV",
    metros: ["Las Vegas", "Henderson", "Reno", "North Las Vegas", "Sparks", "Carson City"],
    travel:
      "Matt Brown travels from Oregon to families in Nevada, from Las Vegas, Henderson and North Las Vegas to Reno, Sparks and Carson City, to prepare the family and lead the intervention in person.",
    facts: [
      {
        title: "Nevada's crisis holds are for mental illness",
        summary:
          "Nevada's involuntary admission law (NRS chapter 433A) applies to a person in a mental health crisis. Its definition excludes diminished capacity caused by substances unless a mental illness also contributes, so addiction alone is not a basis. A crisis hold must end within 72 hours unless a court petition is filed.",
        sources: [
          { label: "NRS chapter 433A", url: "https://www.leg.state.nv.us/NRS/NRS-433A.html" },
          { label: "Nevada courts bench card", url: "https://nvcourts.gov/__data/assets/pdf_file/0022/44266/6Benchcard_IC_November_2021.pdf" },
        ],
      },
      {
        title: "Finding treatment in Nevada",
        summary:
          "Nevada's Division of Public and Behavioral Health keeps a directory of certified substance use treatment providers and partners with Crisis Support Services of Nevada on a statewide substance use hotline. In a crisis, call or text 988.",
        sources: [{ label: "Nevada DPBH: substance use services", url: "https://dpbh.nv.gov/Programs/ClinicalSAPTA/Home_-_SAPTA/" }],
      },
      {
        title: "Naloxone and Nevada's Good Samaritan law",
        summary:
          "Nevada pharmacists can furnish naloxone with or without a prescription. Nevada's Good Samaritan law (NRS 453C.150) protects people who call for help during an overdose from arrest or prosecution for simple possession and use. Families should never hesitate to call 911.",
        sources: [
          { label: "NRS chapter 453C", url: "https://www.leg.state.nv.us/nrs/nrs-453C.html" },
          { label: "Nevada DPBH: overdose and naloxone", url: "https://www.dpbh.nv.gov/Resources/opioids/Overdose-Naloxone" },
        ],
      },
    ],
    resources: [
      { label: "NAMI Nevada", url: "https://naminevada.org", description: "Free family education and support groups in Northern, Southern and Western Nevada." },
      { label: "Al-Anon meeting finder", url: "https://al-anon.org/al-anon-meetings/find-an-al-anon-meeting/", description: "In-person and online meetings for families affected by someone's drinking." },
    ],
    faqs: [
      {
        question: "Can an interventionist come to our family in Las Vegas or Reno?",
        answer:
          "Yes. Matt Brown, a professional interventionist based in Oregon, travels in person to families throughout Nevada, including Las Vegas, Henderson, Reno and Carson City. Requests start with a private consultation through Freedom Interventions.",
      },
      {
        question: "Can I force someone into addiction treatment in Nevada?",
        answer:
          "Generally no. Nevada's involuntary admission law covers mental health crises and excludes impairment caused by substances unless a mental illness also contributes. A voluntary, well-prepared intervention is the main path for Nevada families.",
      },
      {
        question: "Will calling 911 for an overdose get someone arrested in Nevada?",
        answer:
          "Nevada's Good Samaritan law (NRS 453C.150) protects people who seek help for an overdose in good faith from arrest or prosecution for simple possession and use. Call 911 right away.",
      },
    ],
  },
  {
    slug: "arizona",
    name: "Arizona",
    abbr: "AZ",
    metros: ["Phoenix", "Tucson", "Mesa", "Scottsdale", "Flagstaff", "Prescott"],
    travel:
      "Matt Brown travels from Oregon to families throughout Arizona, from Phoenix, Mesa and Scottsdale to Tucson, Flagstaff and Prescott, to prepare the family and lead the intervention in person.",
    facts: [
      {
        title: "Arizona's court-ordered treatment requires a mental disorder",
        summary:
          "Any responsible person, including family, can apply for a court-ordered evaluation in Arizona (A.R.S. 36-520). But the law (A.R.S. 36-501) excludes conditions that are primarily drug or alcohol use unless the person also has a mental disorder. Bills to allow court-ordered treatment for addiction alone failed in 2024, 2025 and 2026.",
        sources: [
          { label: "A.R.S. 36-501", url: "https://www.azleg.gov/ars/36/00501.htm" },
          { label: "A.R.S. 36-520", url: "https://azleg.gov/ars/36/00520.htm" },
        ],
      },
      {
        title: "Vet treatment and sober living carefully",
        summary:
          "Since 2023, Arizona's Medicaid agency (AHCCCS) has suspended payments to hundreds of behavioral health and sober-living providers over alleged fraud, and many people were recruited into fraudulent homes. Before an intervention, check that the program you will offer is licensed and in good standing.",
        sources: [{ label: "AHCCCS: sober living fraud", url: "https://azahcccs.gov/SoberLivingFraud" }],
      },
      {
        title: "Opioid Assistance and Referral Line",
        summary:
          "Arizona's OAR Line, 1-888-688-4222, is free, confidential and open 24/7, staffed by nurses and pharmacists who help people who use opioids and their families. In a crisis, call or text 988.",
        sources: [{ label: "ADHS: OAR Line", url: "https://azdhs.gov/oarline" }],
      },
      {
        title: "Naloxone without a prescription",
        summary:
          "An ADHS statewide standing order lets any Arizona pharmacist dispense naloxone without a prescription, and ADHS lists free pickup sites across the state.",
        sources: [{ label: "ADHS: naloxone", url: "https://www.azdhs.gov/opioid/naloxone/index.php" }],
      },
    ],
    resources: [
      { label: "NAMI Arizona", url: "https://www.namiarizona.org", description: "Free education and peer-led family support across all 15 counties." },
      { label: "Al-Anon meeting finder", url: "https://al-anon.org/al-anon-meetings/find-an-al-anon-meeting/", description: "In-person and online meetings for families affected by someone's drinking." },
    ],
    faqs: [
      {
        question: "Can an interventionist travel to our family in Arizona?",
        answer:
          "Yes. Matt Brown, a professional interventionist based in Oregon, travels in person to families throughout Arizona, including Phoenix, Scottsdale, Tucson and Flagstaff. Requests start with a private consultation through Freedom Interventions.",
      },
      {
        question: "Can I get court-ordered addiction treatment for a family member in Arizona?",
        answer:
          "Only if a mental disorder is also present. Family can apply for a court-ordered evaluation, but Arizona law excludes conditions that are primarily drug or alcohol use. Bills to change that failed through 2026, so most Arizona families rely on a voluntary intervention.",
      },
      {
        question: "How do we avoid fraudulent sober-living homes in Arizona?",
        answer:
          "Check licensure and AHCCCS standing before choosing a program, and be wary of unsolicited offers of free housing or transport. AHCCCS publishes information on its sober living fraud response.",
      },
    ],
  },
  {
    slug: "utah",
    name: "Utah",
    abbr: "UT",
    metros: ["Salt Lake City", "Ogden", "Provo-Orem", "St. George", "Logan", "Park City"],
    travel:
      "Matt Brown travels from his base in Oregon to families across Utah, from Salt Lake City, Ogden and Provo-Orem to St. George and Logan, to prepare the family and lead the intervention in person.",
    facts: [
      {
        title: "Utah has a family petition for court-ordered addiction treatment",
        summary:
          "Utah's Essential Treatment and Intervention law (Utah Code Title 26B, Chapter 5, Part 5, first passed in 2017 as H.B. 286) lets an adult relative, such as a spouse, parent, grandparent, adult child or sibling, ask a district court to order substance use treatment. The petition must name a treatment provider and include a financial guarantee for costs insurance does not cover, and the court holds examinations and a hearing before ordering treatment. An intervention is usually tried first because it is voluntary, faster and keeps the family relationship intact; the court route is worth understanding as a backstop.",
        sources: [
          { label: "Utah Courts: Essential treatment and intervention", url: "https://www.utcourts.gov/en/self-help/case-categories/family/intervention.html" },
          { label: "Utah H.B. 286 (2017)", url: "https://le.utah.gov/~2017/bills/hbillenr/HB0286.htm" },
        ],
      },
      {
        title: "Crisis help and treatment in Utah",
        summary:
          "Call or text 988. Utah DHHS says 988 covers substance use crises and can send mobile crisis outreach teams statewide. For ongoing treatment, the Office of Substance Use and Mental Health keeps a county map of Local Authorities that coordinate public treatment.",
        sources: [
          { label: "Utah 988", url: "https://988.utah.gov/" },
          { label: "Utah SUMH Local Authorities map", url: "https://sumh.utah.gov/contact/location-map/" },
        ],
      },
      {
        title: "Naloxone without a prescription",
        summary:
          "Utah pharmacists can dispense naloxone without an individual prescription under a statewide standing order and a 2023 law (H.B. 288), and Narcan nasal spray is sold over the counter. Families of someone using opioids should keep it at home.",
        sources: [
          { label: "Utah DHHS Opidemic: naloxone", url: "https://opidemic.utah.gov/naloxone/" },
        ],
      },
    ],
    resources: [
      { label: "NAMI Utah family programs", url: "https://namiut.org/our-programs", description: "Family-to-Family classes and support groups for relatives." },
      { label: "Al-Anon meeting finder", url: "https://al-anon.org/al-anon-meetings/find-an-al-anon-meeting/", description: "In-person and online meetings for families affected by someone's drinking." },
    ],
    faqs: [
      {
        question: "Can an interventionist come to our home in Utah?",
        answer:
          "Yes. Matt Brown, a professional interventionist based in Oregon, travels in person to families throughout Utah, including Salt Lake City, Ogden, Provo-Orem and St. George. Requests start with a private consultation through Freedom Interventions.",
      },
      {
        question: "Can I force my adult child into addiction treatment in Utah?",
        answer:
          "Utah is one of the few states with a family petition for court-ordered substance use treatment: Essential Treatment and Intervention. An adult relative can petition a district court, but the petition must name a provider and include a financial guarantee, and the court decides after examinations and a hearing. Talk with an attorney about whether it fits; many families try a voluntary intervention first.",
      },
      {
        question: "Where can a Utah family get help in a crisis?",
        answer: "If someone is in immediate danger, call 911. For a mental health or substance use crisis, call or text 988; in Utah it can send a mobile crisis team.",
      },
    ],
  },
  {
    slug: "montana",
    name: "Montana",
    abbr: "MT",
    metros: ["Billings", "Missoula", "Great Falls", "Bozeman", "Kalispell", "Helena"],
    travel:
      "Matt Brown travels from Oregon to families across Montana, including Billings, Missoula, Great Falls, Bozeman, Kalispell and Helena. Distance should not decide whether your family gets a planned intervention.",
    facts: [
      {
        title: "Montana's commitment law is written for alcohol",
        summary:
          "Montana's substance use commitment statute (MCA 53-24-302) is written for alcohol. A spouse, guardian, relative, physician or treatment facility can petition a district court when the person habitually lacks self-control over drinking and has threatened, attempted or caused physical harm, or is incapacitated by alcohol. Whether it reaches other drugs is a question for a Montana attorney. Most families never need it: a voluntary, planned intervention comes first.",
        sources: [
          { label: "MCA 53-24-302", url: "https://mca.legmt.gov/bills/mca/title_0530/chapter_0240/part_0030/section_0020/0530-0240-0030-0020.html" },
        ],
      },
      {
        title: "Finding treatment in Montana",
        summary:
          "For a crisis, call or text 988. Montana DPHHS publishes a county-by-county list of state-approved substance use treatment providers, which helps the family line up a treatment option before the intervention.",
        sources: [
          { label: "Montana DPHHS substance use services", url: "https://dphhs.mt.gov/BHDD/SubstanceAbuse/index" },
          { label: "State-approved SUD treatment providers (PDF)", url: "https://dphhs.mt.gov/assets/BHDD/SubstanceAbuse/StateApprovedSubstanceUseTreatmentProviders.pdf" },
        ],
      },
      {
        title: "Naloxone without a prescription",
        summary:
          "A DPHHS statewide standing order lets Montana pharmacists dispense naloxone without an individual prescription, with no training required, and some community organizations give it out free. Narcan is also sold over the counter.",
        sources: [{ label: "Montana DPHHS: opioids and naloxone", url: "https://dphhs.mt.gov/BHDD/naloxone/opioidandnaloxone" }],
      },
    ],
    resources: [
      { label: "NAMI Montana", url: "https://www.namimt.org/programs", description: "Family-to-Family classes and local affiliates across the state." },
      { label: "Al-Anon meeting finder", url: "https://al-anon.org/al-anon-meetings/find-an-al-anon-meeting/", description: "In-person and online meetings for families affected by someone's drinking." },
    ],
    faqs: [
      {
        question: "Does an interventionist travel to Montana?",
        answer:
          "Yes. Matt Brown is based in Oregon and travels in person to families in Montana, including Billings, Missoula, Bozeman, Great Falls, Kalispell and Helena. Start with a private consultation through Freedom Interventions.",
      },
      {
        question: "Can a family commit someone to addiction treatment in Montana?",
        answer:
          "Montana's commitment statute for substance use (MCA 53-24-302) is written for alcohol and requires a court petition showing harm or incapacity. Ask a Montana attorney whether it applies to your situation; a planned, voluntary intervention is the usual first step.",
      },
      {
        question: "Who do we call in a Montana crisis?",
        answer: "Call 911 for immediate danger. Call or text 988 for a mental health or substance use crisis.",
      },
    ],
  },
  {
    slug: "wyoming",
    name: "Wyoming",
    abbr: "WY",
    metros: ["Cheyenne", "Casper", "Gillette", "Laramie", "Rock Springs", "Sheridan"],
    travel:
      "Matt Brown travels from Oregon to families in Wyoming, from Cheyenne, Casper and Laramie to Gillette, Rock Springs and Sheridan, so the intervention happens where your family is.",
    facts: [
      {
        title: "Wyoming has no court route for addiction alone",
        summary:
          "Wyoming's involuntary hospitalization law (Title 25, W.S. 25-10-101 et seq.) covers mental illness, and its definition excludes addiction to drugs or alcohol unless it occurs alongside a mental illness. For most families that means treatment has to be accepted voluntarily, which is exactly what a well-prepared intervention is designed for.",
        sources: [
          { label: "Wyoming Title 25 definitions and forms", url: "https://wdht25.wyo.gov/definitions-forms" },
          { label: "Wyoming Department of Health: mental health crisis", url: "https://health.wyo.gov/behavioralhealth/mhsa/mental-health-crisis/" },
        ],
      },
      {
        title: "Crisis help and treatment in Wyoming",
        summary:
          "Call, text or chat 988; calls from 307 numbers go first to Wyoming-based centers. The Wyoming Department of Health keeps a county directory of substance use treatment, including residential programs. Since July 2024, state-funded treatment runs through Behavioral Health Centers under the state's redesigned benefit plans.",
        sources: [
          { label: "Wyoming 988", url: "https://health.wyo.gov/publichealth/prevention/wivpp/suicide-prevention/988-suicide-crisis-lifeline/" },
          { label: "WDH: find substance use treatment", url: "https://health.wyo.gov/behavioralhealth/mhsa/treatment/" },
          { label: "WDH: behavioral health redesign", url: "https://health.wyo.gov/changes-underway-for-wyomings-behavioral-health-system/" },
        ],
      },
      {
        title: "Getting naloxone in Wyoming",
        summary:
          "Narcan is sold over the counter at most pharmacies, and the Wyoming Department of Health's Community Naloxone Resource Map shows places to get it at no cost.",
        sources: [{ label: "WDH naloxone resource map", url: "https://health.wyo.gov/new-online-tool-to-help-people-find-naloxone-launched-by-the-wyoming-department-of-health-2/" }],
      },
    ],
    resources: [
      { label: "NAMI Wyoming affiliates", url: "https://nami.org/wyoming-affiliate-directory", description: "Family education and support groups." },
      { label: "Al-Anon meeting finder", url: "https://al-anon.org/al-anon-meetings/find-an-al-anon-meeting/", description: "In-person and online meetings for families affected by someone's drinking." },
    ],
    faqs: [
      {
        question: "Is there an interventionist who serves Wyoming?",
        answer:
          "Yes. Matt Brown, a professional interventionist based in Oregon, travels in person to families across Wyoming, including Cheyenne, Casper, Laramie and Gillette. Requests start with a private consultation through Freedom Interventions.",
      },
      {
        question: "Can a Wyoming family force someone into rehab?",
        answer:
          "Generally no. Wyoming's involuntary hospitalization law is for mental illness and excludes addiction unless it occurs with a mental illness. That makes a well-prepared, voluntary intervention the main path for most families.",
      },
      {
        question: "Who do we call in a Wyoming crisis?",
        answer: "Call 911 for immediate danger. Call, text or chat 988 for a mental health or substance use crisis.",
      },
    ],
  },
  {
    slug: "colorado",
    name: "Colorado",
    abbr: "CO",
    metros: ["Denver-Aurora", "Colorado Springs", "Fort Collins", "Boulder", "Greeley", "Pueblo"],
    travel:
      "Matt Brown travels from Oregon to families throughout Colorado, from Denver-Aurora, Boulder and Fort Collins to Colorado Springs, Greeley and Pueblo, to prepare the family and lead the intervention in person.",
    facts: [
      {
        title: "Colorado allows emergency and court commitment for substance use",
        summary:
          "Colorado has two substance-use-specific routes. Under C.R.S. 27-81-111, a spouse, relative, guardian, physician or other responsible person can apply for emergency commitment to a licensed withdrawal-management program, which can hold the person for up to five days unless a petition is filed. Under C.R.S. 27-81-112, a court can order involuntary treatment after a petition. The state Behavioral Health Administration runs the substance use commitment process and explains it for families.",
        sources: [
          { label: "Colorado BHA: substance use commitment", url: "https://bha.colorado.gov/for-individuals-and-families/involuntary-treatment/substance-use-commitment" },
        ],
      },
      {
        title: "Colorado Crisis Services and treatment search",
        summary:
          "Colorado Crisis Services answers 24/7 at 1-844-493-8255, or text TALK to 38255, and runs walk-in centers. OwnPath, the state's searchable directory, helps families find licensed treatment before an intervention.",
        sources: [{ label: "Colorado BHA: OwnPath", url: "https://bha.colorado.gov/blog-post/ownpath-launches-in-colorado" }],
      },
      {
        title: "Naloxone without a prescription",
        summary:
          "State standing orders let Colorado pharmacies dispense naloxone without an individual prescription, and the law allows it to be given to family members and friends. Many local public health agencies give it out free.",
        sources: [{ label: "CDPHE: naloxone standing orders", url: "https://cdphe.colorado.gov/overdose-prevention/naloxone-standing-orders" }],
      },
    ],
    resources: [
      { label: "Al-Anon meeting finder", url: "https://al-anon.org/al-anon-meetings/find-an-al-anon-meeting/", description: "In-person and online meetings for families affected by someone's drinking." },
      { label: "NAMI Colorado", url: "https://namicolorado.org", description: "Family education and support across Colorado." },
    ],
    faqs: [
      {
        question: "Can an interventionist come to our family in Colorado?",
        answer:
          "Yes. Matt Brown, a professional interventionist based in Oregon, travels in person to families across Colorado, including Denver, Colorado Springs, Fort Collins and Boulder. Requests start with a private consultation through Freedom Interventions.",
      },
      {
        question: "Can I get my loved one committed for addiction in Colorado?",
        answer:
          "Colorado is one of the states with substance-use-specific commitment: emergency commitment to a licensed detox program for up to five days (C.R.S. 27-81-111) and court-ordered involuntary treatment (C.R.S. 27-81-112). The Behavioral Health Administration explains the process. A voluntary intervention is usually tried first.",
      },
      {
        question: "What is the Colorado crisis line?",
        answer: "Colorado Crisis Services: 1-844-493-8255, or text TALK to 38255, 24/7. For immediate danger, call 911.",
      },
    ],
  },
  {
    slug: "new-mexico",
    name: "New Mexico",
    abbr: "NM",
    metros: ["Albuquerque", "Las Cruces", "Santa Fe", "Rio Rancho", "Farmington", "Roswell"],
    travel:
      "Matt Brown travels from Oregon to families across New Mexico, including Albuquerque, Santa Fe, Las Cruces, Rio Rancho, Farmington and Roswell, so the intervention happens in person where your family lives.",
    facts: [
      {
        title: "No separate court route for addiction alone",
        summary:
          "New Mexico law provides protective custody for people who are dangerously intoxicated, but we could not confirm a law that lets families obtain court-ordered substance use treatment. Involuntary commitment and assisted outpatient treatment run through the state's mental health code, which the Legislature revised in 2026. Ask a New Mexico attorney about your situation; for most families, a voluntary intervention is the realistic path.",
        sources: [
          { label: "New Mexico Legislature: 2026 SB 3", url: "https://www.nmlegis.gov/Sessions/26%20Regular/bills/senate/SB0003.html" },
        ],
      },
      {
        title: "New Mexico Crisis and Access Line",
        summary:
          "The New Mexico Crisis and Access Line answers 24/7 at 1-855-662-7474 (1-855-NMCRISIS). The Peer-to-Peer Warmline is 1-855-466-7100. Since 2025 the state has also been building regional behavioral health plans under the Behavioral Health Reform and Investment Act.",
        sources: [
          { label: "NM Crisis and Access Line", url: "https://nmcrisisline.com/" },
          { label: "NM HCA: Behavioral Health Reform and Investment Act", url: "https://www.hca.nm.gov/partners-providers/reforms-initiatives/behavioral-health-reform-investment-act-bhria" },
        ],
      },
      {
        title: "Free naloxone in New Mexico",
        summary:
          "A statewide standing order lets pharmacists dispense naloxone without an individual prescription, and NMHealth gives it out free at Public Health Offices and community programs.",
        sources: [{ label: "NMHealth: opioid overdose prevention", url: "https://www.nmhealth.org/about/erd/ibeb/pos/ospr/" }],
      },
    ],
    resources: [
      { label: "NAMI New Mexico affiliates", url: "https://www.nami.org/find-your-local-nami/new-mexico-affiliate-directory/", description: "Family education and support groups." },
      { label: "Al-Anon meeting finder", url: "https://al-anon.org/al-anon-meetings/find-an-al-anon-meeting/", description: "In-person and online meetings for families affected by someone's drinking." },
    ],
    faqs: [
      {
        question: "Is there an interventionist who travels to New Mexico?",
        answer:
          "Yes. Matt Brown, a professional interventionist based in Oregon, travels in person to families in New Mexico, including Albuquerque, Santa Fe and Las Cruces. Requests start with a private consultation through Freedom Interventions.",
      },
      {
        question: "Can a family force addiction treatment in New Mexico?",
        answer:
          "We could not confirm a New Mexico law that lets families obtain court-ordered treatment for substance use alone; commitment runs through the mental health code. A New Mexico attorney can advise on a specific situation. For most families the path is a voluntary, well-prepared intervention.",
      },
      {
        question: "What is the New Mexico crisis line?",
        answer: "The New Mexico Crisis and Access Line: 1-855-662-7474, 24/7. You can also call or text 988. For immediate danger, call 911.",
      },
    ],
  },
];

/** Every region with its own page: the 11 western states, Western Canada, then other states with city pages. */
export const serviceRegions: WesternState[] = [...westernStates, ...westernProvinces, ...nationalStates];

export const getWesternState = (slug?: string) => serviceRegions.find((state) => state.slug === slug);

export const westernStatePaths = () => serviceRegions.map((state) => `${INTERVENTION_HUB_PATH}/${state.slug}`);

export { metroPages, nationalStates, westernProvinces };

export const getMetroPage = (slug?: string) => metroPages.find((metro) => metro.slug === slug);

export const metroPagePaths = () => metroPages.map((metro) => `${FAMILY_HELP_HUB_PATH}/${metro.slug}`);
