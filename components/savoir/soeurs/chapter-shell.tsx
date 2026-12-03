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
    // Accent rosé propre à l'Espace Sœurs (voir .theme-sisters dans globals.css).
    <div className="theme-sisters theme-sisters-bg flex min-h-0 flex-1 flex-col">
      <ModuleShell
        basePath="/savoir/soeurs"
        chapters={SOEURS_CHAPTERS}
        chapter={chapter}
        prev={prev}
        next={next}
        stickyNav
      >
        {children}
      </ModuleShell>
    </div>
  );
}
