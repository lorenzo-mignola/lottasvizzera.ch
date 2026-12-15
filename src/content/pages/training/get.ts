import type { TrainingPageContent } from "./schema";
import type { Locale } from "@/types/locale";
import { trainingDe } from "./de";
import { trainingIt } from "./it";

const byLocale = {
  it: trainingIt,
  de: trainingDe,
} satisfies Record<Locale, TrainingPageContent>;

export type { TrainingPageContent } from "./schema";

export function getTrainingPageContent(locale: Locale): TrainingPageContent {
  return byLocale[locale];
}
