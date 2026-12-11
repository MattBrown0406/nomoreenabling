import assert from "node:assert/strict";
import test from "node:test";
import { assessmentCountOnly } from "../supabase/functions/track-funnel-event/assessmentPrivacy.ts";
import { isAssessmentPrivacyPath } from "../src/lib/assessmentPrivacy.ts";

const raw = {
  page_path: "/family-situation-assessment/?example=fixture",
  page_title: "fixture title",
  referrer: "https://example.invalid/",
  source: "family_situation_assessment",
  article_slug: "fixture",
  assessment_result: "safety",
  offer_slug: "fixture offer",
  target_href: "/support/fixture",
  metadata: { nested: { answers: ["fixture"] }, reason: "fixture" },
};
const count = (event_name) => ({
  event_name,
  page_path: "/family-situation-assessment",
  source: "family_situation_assessment",
});

test("assessment completion keeps only the count fields, even for older clients", () => {
  assert.deepEqual(assessmentCountOnly("assessment_completed", raw), count("assessment_completed"));
  assert.deepEqual(assessmentCountOnly("assessment_route_click", { metadata: raw }), count("assessment_route_click"));
});

test("assessment email analytics are minimized by source or normalized path", () => {
  assert.deepEqual(assessmentCountOnly("email_capture_success", { ...raw, page_path: "/" }), count("email_capture_success"));
  assert.deepEqual(assessmentCountOnly("email_capture_failure", { ...raw, source: undefined }), count("email_capture_failure"));
});

test("the server guard leaves other funnels alone", () => {
  assert.equal(assessmentCountOnly("email_capture_success", { ...raw, source: "boundaries_course", page_path: "/boundaries-course" }), null);
});

test("only assessment and crisis pages are isolated, including slash/case variants", () => {
  assert.equal(isAssessmentPrivacyPath("/family-situation-assessment"), true);
  assert.equal(isAssessmentPrivacyPath("/TOPIC-HUBS/CRISIS-AND-SAFETY/"), true);
  assert.equal(isAssessmentPrivacyPath("/articles/paying-rent-for-addicted-adult-child"), false);
  assert.equal(isAssessmentPrivacyPath("/topic-hubs"), false);
});
