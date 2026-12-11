const ASSESSMENT_PRIVACY_PATHS = new Set([
  "/family-situation-assessment",
  "/topic-hubs/crisis-and-safety",
]);

// index.html uses these same paths before any third-party scripts can load.
export const isAssessmentPrivacyPath = (pathname: string) =>
  ASSESSMENT_PRIVACY_PATHS.has(pathname.replace(/\/+$/, "").toLowerCase());
