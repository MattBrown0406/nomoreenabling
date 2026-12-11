import { supabase } from "@/integrations/supabase/client";

export type FunnelEventName =
  | "answer_question_submit"
  | "answer_page_view"
  | "answer_page_click"
  | "official_resource_click"
  | "assessment_started"
  | "assessment_completed"
  | "assessment_route_click"
  | "email_capture_view"
  | "email_capture_attempt"
  | "email_capture_success"
  | "email_capture_failure"
  | "sticky_cta_click"
  | "article_intent_cta_click"
  | "topic_hub_cta_click"
  | "lead_magnet_signup"
  | "consultation_request"
  | "advertiser_inquiry"
  | "sponsor_impression"
  | "bridge_page_click"
  | "outbound_offer_click"
  | "calculator_cta_click"
  | "calculator_completed";

interface FunnelEventProperties {
  source?: string;
  articleSlug?: string;
  assessmentResult?: string;
  offerSlug?: string;
  targetHref?: string;
  metadata?: Record<string, unknown>;
}

const ASSESSMENT_PATH = "/family-situation-assessment";
const ASSESSMENT_SOURCE = "family_situation_assessment";
const ASSESSMENT_EVENTS = new Set<FunnelEventName>([
  "assessment_started",
  "assessment_completed",
  "assessment_route_click",
]);

export const trackFunnelEvent = async (eventName: FunnelEventName, properties: FunnelEventProperties = {}) => {
  if (typeof window === "undefined") return;

  const countOnly = ASSESSMENT_EVENTS.has(eventName) || properties.source === ASSESSMENT_SOURCE ||
    window.location.pathname.replace(/\/+$/, "").toLowerCase() === ASSESSMENT_PATH;

  try {
    await supabase.functions.invoke("track-funnel-event", {
      body: countOnly ? {
        event_name: eventName,
        page_path: ASSESSMENT_PATH,
        source: ASSESSMENT_SOURCE,
      } : {
        event_name: eventName,
        page_path: window.location.pathname,
        page_title: document.title,
        referrer: document.referrer || null,
        source: properties.source,
        article_slug: properties.articleSlug,
        assessment_result: properties.assessmentResult,
        offer_slug: properties.offerSlug,
        target_href: properties.targetHref,
        metadata: properties.metadata ?? {},
      },
    });
  } catch {
    // Analytics should never interrupt a reader who is trying to get help.
  }
};
