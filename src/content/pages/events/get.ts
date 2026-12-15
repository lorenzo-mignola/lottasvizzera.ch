import type { EventsPageContent } from "./schema";
import type { Locale } from "@/types/locale";
import { eventsDe } from "./de";
import { eventsIt } from "./it";

const byLocale = {
  it: eventsIt,
  de: eventsDe,
} satisfies Record<Locale, EventsPageContent>;

export type { EventsPageContent } from "./schema";

export function getEventsPageContent(locale: Locale): EventsPageContent {
  return byLocale[locale];
}
