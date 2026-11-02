import { ModuleShell } from "@/components/savoir/module-shell";
import {
  SOEURS_CHAPTERS,
  type SoeursChapter,
} from "@/lib/savoir/soeurs-chapters";

type ChapterShellProps = {
  chapter: SoeursChapter;
  prev: SoeursChapter | null;
  next: SoeursChapter | null;
  children: React.ReactNode;
};

export function ChapterShell({
  chapter,
  prev,
  next,
  children,
}: ChapterShellProps) {
  return (
    <ModuleShell
      basePath="/savoir/soeurs"
      chapters={SOEURS_CHAPTERS}
      chapter={chapter}
      prev={prev}
      next={next}
    >
      {children}
    </ModuleShell>
  );
}
