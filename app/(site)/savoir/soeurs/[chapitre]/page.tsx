import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SOEURS_CONTENT } from "@/components/savoir/soeurs/chapter-content";
import { ChapterShell } from "@/components/savoir/soeurs/chapter-shell";
import {
  getAdjacentSoeursChapters,
  getSoeursChapter,
  SOEURS_CHAPTERS,
  type SoeursChapterId,
} from "@/lib/savoir/soeurs-chapters";
import { pageSeo } from "@/lib/seo";

type PageProps = {
  params: Promise<{ chapitre: string }>;
};

export function generateStaticParams() {
  return SOEURS_CHAPTERS.map((c) => ({ chapitre: c.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { chapitre } = await params;
  const chapter = getSoeursChapter(chapitre);
  if (!chapter) return { title: "Chapitre — Espace Sœurs" };
  return pageSeo({
    title: `${chapter.title} — Espace Sœurs`,
    description: `Chapitre ${chapter.short} de l'Espace Sœurs : ${chapter.title}.`,
    path: `/savoir/soeurs/${chapitre}`,
  });
}

export default async function SoeursChapitrePage({ params }: PageProps) {
  const { chapitre } = await params;
  const chapter = getSoeursChapter(chapitre);
  if (!chapter || !(chapitre in SOEURS_CONTENT)) notFound();

  const Content = SOEURS_CONTENT[chapitre as SoeursChapterId];
  const { prev, next } = getAdjacentSoeursChapters(chapitre);

  return (
    <ChapterShell chapter={chapter} prev={prev} next={next}>
      <Content />
    </ChapterShell>
  );
}
