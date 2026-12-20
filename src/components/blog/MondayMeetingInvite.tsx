import { useEffect, useState } from "react";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackFunnelEvent } from "@/lib/funnelAnalytics";
import { MONDAY_MEETING_TIME, nextMondayMeetingLabel } from "@/lib/mondayMeeting";

const REGISTER_URL =
  "https://soberhelpline.com/family-squares?utm_source=nomoreenabling&utm_medium=article&utm_campaign=article_end_monday_meeting";

/**
 * An invitation to Family Squares, the free Monday family meeting hosted by Sober Helpline,
 * with the next date. Shown at the end of every article as the first next step.
 */
const MondayMeetingInvite = ({ articleSlug }: { articleSlug: string }) => {
  // Worked out after load, so prerendered pages and the browser always agree.
  const [when, setWhen] = useState("Every Monday");
  useEffect(() => setWhen(nextMondayMeetingLabel()), []);

  return (
    <aside aria-label="Free Monday family meeting" className="rounded-2xl border border-primary/25 bg-primary/5 p-6" data-testid="monday-invite">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-primary">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Free · {when}, {MONDAY_MEETING_TIME}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-foreground">Talk it through with other families this Monday</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Family Squares is a free family support meeting on Zoom, led by Matt Brown and hosted by Sober
            Helpline. Listen with your camera off or bring your question.
          </p>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              void trackFunnelEvent("outbound_offer_click", {
                source: "article_end_monday_meeting",
                articleSlug,
                offerSlug: "family-squares",
                targetHref: REGISTER_URL,
              });
            }}
          >
            Save my free spot
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </aside>
  );
};

export default MondayMeetingInvite;
