import type { SavoirChapter } from "@/lib/savoir/types";
import { getAdjacentFromList } from "@/lib/savoir/types";

export type SoeursChapterId =
  | "intro"
  | "haya"
  | "hijab"
  | "savoir"
  | "mariage"
  | "finances"
  | "mere";

export type SoeursChapter = SavoirChapter & {
  id: SoeursChapterId;
};

export const SOEURS_CHAPTERS: SoeursChapter[] = [
  { id: "intro", title: "Honorée par Allah", short: "Honorée", highlight: true },
  { id: "haya", title: "La Pudeur (Haya)", short: "Haya" },
  { id: "hijab", title: "Le Hijab", short: "Hijab" },
  { id: "savoir", title: "Le Droit au Savoir", short: "Savoir" },
  { id: "mariage", title: "Mariage & Mahr", short: "Mariage" },
  { id: "finances", title: "Biens & Héritage", short: "Biens" },
  { id: "mere", title: "La Mère", short: "Mère" },
];

export function getSoeursChapter(id: string): SoeursChapter | undefined {
  return SOEURS_CHAPTERS.find((c) => c.id === id);
}

export function getAdjacentSoeursChapters(id: string): {
  prev: SoeursChapter | null;
  next: SoeursChapter | null;
} {
  return getAdjacentFromList(
    SOEURS_CHAPTERS,
    id
  ) as { prev: SoeursChapter | null; next: SoeursChapter | null };
}

export const SOEURS_BASE_PATH = "/savoir/soeurs";

/** Vrai sur la page d'accueil et les chapitres de l'Espace Sœurs. */
export function isSoeursPath(pathname: string): boolean {
  return (
    pathname === SOEURS_BASE_PATH ||
    pathname.startsWith(`${SOEURS_BASE_PATH}/`)
  );
}
