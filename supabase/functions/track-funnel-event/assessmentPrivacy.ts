const ASSESSMENT_PATH = "/family-situation-assessment";
const ASSESSMENT_SOURCE = "family_situation_assessment";
const ASSESSMENT_EVENT_NAMES = new Set([
  "assessment_started",
  "assessment_completed",
  "assessment_route_click",
]);

const normalize = (value: unknown) =>
  typeof value === "string" ? value.trim().toLowerCase() : "";

export const assessmentCountOnly = (
  eventName: string,
  payload: Record<string, unknown>,
) => {
  const pagePath = normalize(payload.page_path).split(/[?#]/, 1)[0].replace(/\/+$/, "");
  if (
    !ASSESSMENT_EVENT_NAMES.has(eventName) &&
    normalize(payload.source) !== ASSESSMENT_SOURCE &&
    pagePath !== ASSESSMENT_PATH
  ) {
    return null;
  }

  // This is an allowlist, not a list of known sensitive keys. Result-derived
  // links, referrers, and arbitrary metadata are not needed for event totals.
  return {
    event_name: eventName,
    page_path: ASSESSMENT_PATH,
    source: ASSESSMENT_SOURCE,
  };
};
