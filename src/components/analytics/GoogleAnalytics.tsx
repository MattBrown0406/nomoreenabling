import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { isAssessmentPrivacyPath } from "@/lib/assessmentPrivacy";

const GA_MEASUREMENT_ID = "G-T8Q605D5GN";
const UNTRACKED_PATHS = new Set(["/next-step", "/the-mirror/embed", "/admin", "/unsubscribe"]);

declare global {
  interface Window {
    gtag?: (
      command: "config" | "event" | "js",
      targetId: string | Date,
      config?: Record<string, string | number | boolean | undefined>
    ) => void;
  }
}

const GoogleAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    if (typeof window.gtag !== "function") return;
    // Mirrors the index.html exclusions (embed promises no tracking; admin
    // shows lead PII; unsubscribe is a private link).
    const path = location.pathname.replace(/\/+$/, "").toLowerCase();
    if (UNTRACKED_PATHS.has(path) || isAssessmentPrivacyPath(path)) return;

    // react-helmet applies the new <title> on an animation frame, after this
    // effect runs; wait for it so page_title isn't the previous page's.
    const timer = window.setTimeout(() => {
      window.gtag?.("event", "page_view", {
        send_to: GA_MEASUREMENT_ID,
        page_path: `${location.pathname}${location.search}`,
        page_location: window.location.href,
        page_title: document.title,
      });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search]);

  return null;
};

export default GoogleAnalytics;
