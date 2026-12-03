import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  BookOpen,
  Flower2,
  Gem,
  GraduationCap,
  HandHeart,
  Heart,
  Scale,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import {
  SOEURS_CHAPTERS,
  type SoeursChapterId,
} from "@/lib/savoir/soeurs-chapters";
import { cn } from "@/lib/utils";

/** Même accent que la carte « Espace Sœurs » de l'accueil. */
const ACCENT = "#f2a7c3";
const ACCENT_RGB = "242, 167, 195";

const CHAPTER_META: Record<
  SoeursChapterId,
  { icon: LucideIcon; theme: string; teaser: string }
> = {
  intro: {
    icon: Sparkles,
    theme: "Bienvenue",
    teaser: "Allah vous a créée, vous connaît et vous honore.",
  },
  haya: {
    icon: Gem,
    theme: "Le cœur",
    teaser: "Avant d'être un vêtement, la pudeur est un état du cœur.",
  },
  hijab: {
    icon: Flower2,
    theme: "Adoration",
    teaser: "Comprendre pourquoi Allah l'a prescrit, et ce qu'il change.",
  },
  savoir: {
    icon: GraduationCap,
    theme: "Science",
    teaser: "Apprendre n'est pas un privilège : c'est une obligation.",
  },
  mariage: {
    icon: HandHeart,
    theme: "Union",
    teaser: "Consentement, mahr, droits : un engagement qui vous protège.",
  },
  finances: {
    icon: Scale,
    theme: "Indépendance",
    teaser: "Vos biens, votre héritage : des droits accordés il y a 14 siècles.",
  },
  mere: {
    icon: Baby,
    theme: "Honneur",
    teaser: "Trois fois avant le père : une place sans équivalent.",
  },
};

const accentVars = {
  "--sister-accent": ACCENT,
  "--sister-accent-rgb": ACCENT_RGB,
} as CSSProperties;

function revealDelay(index: number): CSSProperties {
  return { animationDelay: `${0.06 + index * 0.06}s` };
}

export function SoeursHub() {
  const [first, ...rest] = SOEURS_CHAPTERS;
  const firstMeta = CHAPTER_META[first.id];
  const FirstIcon = firstMeta.icon;

  return (
    <main
      style={accentVars}
      className="theme-sisters theme-sisters-bg mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-4 pt-4 pb-10 sm:px-6 md:gap-12 md:px-8 md:py-10"
    >
      <Link
        href="/savoir"
        className="inline-flex items-center gap-1.5 self-start rounded-full py-1 text-sm text-brand-mist transition-colors hover:text-[var(--sister-accent)]"
      >
        <ArrowLeft className="size-3.5" />
        Savoir
      </Link>

      {/* ——— HERO ——— */}
      <header
        className="home-reveal relative overflow-hidden rounded-[1.75rem] border px-5 pt-8 pb-6 text-center sm:px-8 md:rounded-[2.25rem] md:px-12 md:py-12 md:text-left"
        style={{
          borderColor: `rgba(${ACCENT_RGB}, 0.28)`,
          background: `linear-gradient(160deg, rgba(${ACCENT_RGB}, 0.16) 0%, rgba(38, 27, 45, 0.92) 45%, rgba(20, 13, 24, 0.98) 100%)`,
        }}
      >
        {/* Halos — statiques (aucun coût d'animation) */}
        <span
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 size-64 -translate-x-1/2 rounded-full opacity-25 blur-3xl md:left-auto md:-right-16 md:translate-x-0"
          style={{ backgroundColor: ACCENT }}
        />
        <Flower2
          aria-hidden
          strokeWidth={0.75}
          className="pointer-events-none absolute -right-8 -bottom-10 size-44 opacity-[0.07] md:size-64"
          style={{ color: ACCENT }}
        />

        <div className="relative flex flex-col items-center gap-5 md:items-start">
          <span
            className="flex size-16 items-center justify-center rounded-[1.4rem] border shadow-lg md:size-[4.5rem]"
            style={{
              color: ACCENT,
              borderColor: `rgba(${ACCENT_RGB}, 0.4)`,
              backgroundColor: `rgba(${ACCENT_RGB}, 0.12)`,
              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.14), 0 12px 32px rgba(${ACCENT_RGB}, 0.18)`,
            }}
          >
            <Flower2 className="size-8 md:size-9" strokeWidth={1.75} />
          </span>

          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase"
            style={{
              color: ACCENT,
              borderColor: `rgba(${ACCENT_RGB}, 0.3)`,
              backgroundColor: `rgba(${ACCENT_RGB}, 0.08)`,
            }}
          >
            Pour les sœurs
          </span>

          <div className="space-y-3">
            <h1 className="text-[2.35rem] leading-[1.05] font-extrabold tracking-tight text-brand-pearl sm:text-5xl md:text-6xl">
              Espace{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(100deg, ${ACCENT} 0%, #f0d1bc 55%, ${ACCENT} 100%)`,
                }}
              >
                Sœurs
              </span>
            </h1>
            <p className="mx-auto max-w-md text-[0.95rem] leading-relaxed text-brand-soft md:mx-0 md:max-w-xl md:text-lg">
              La pudeur, le hijab et les droits que l&apos;Islam accorde à la
              femme — un parcours écrit pour vous, ma sœur.
            </p>
          </div>

          {/* Repères rapides */}
          <ul className="grid w-full grid-cols-3 gap-2 sm:max-w-md">
            {[
              { icon: BookOpen, value: `${SOEURS_CHAPTERS.length}`, label: "chapitres" },
              { icon: Heart, value: "Coran", label: "& Sunna" },
              { icon: Sparkles, value: "À votre", label: "rythme" },
            ].map(({ icon: Icon, value, label }) => (
              <li
                key={label}
                className="flex flex-col items-center gap-1 rounded-2xl border border-white/[0.06] bg-brand-night/40 px-2 py-3"
              >
                <Icon className="size-4" style={{ color: ACCENT }} strokeWidth={2} />
                <span className="text-sm font-bold text-brand-pearl">{value}</span>
                <span className="text-[10px] tracking-wide text-brand-mist uppercase">
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <Link
            href={`/savoir/soeurs/${first.id}`}
            className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl px-6 text-[0.95rem] font-bold text-brand-night shadow-lg transition-transform active:scale-[0.98] sm:w-auto"
            style={{
              background: `linear-gradient(135deg, #f7c6d8 0%, ${ACCENT} 45%, #f0d1bc 100%)`,
              boxShadow: `0 12px 30px rgba(${ACCENT_RGB}, 0.28), inset 0 1px 0 rgba(255,255,255,0.45)`,
            }}
          >
            Commencer le parcours
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </header>

      {/* ——— PARCOURS ——— */}
      <section aria-labelledby="soeurs-parcours" className="space-y-4">
        <div className="flex items-end justify-between gap-3 px-1">
          <h2
            id="soeurs-parcours"
            className="text-xl font-extrabold tracking-tight text-brand-pearl md:text-2xl"
          >
            Le parcours
          </h2>
          <span className="text-[10px] font-bold tracking-[0.18em] text-brand-steel-400 uppercase">
            {SOEURS_CHAPTERS.length} étapes
          </span>
        </div>

        <ol className="grid gap-3 md:grid-cols-2 md:gap-4">
          {/* Chapitre d'ouverture, mis en avant */}
          <li className="home-reveal md:col-span-2" style={revealDelay(0)}>
            <Link
              href={`/savoir/soeurs/${first.id}`}
              className="group relative flex items-center gap-4 overflow-hidden rounded-[1.4rem] border p-4 transition-colors md:p-5"
              style={{
                borderColor: `rgba(${ACCENT_RGB}, 0.35)`,
                background: `linear-gradient(120deg, rgba(${ACCENT_RGB}, 0.14) 0%, rgba(31, 22, 36, 0.9) 60%)`,
              }}
            >
              <span
                className="flex size-12 shrink-0 items-center justify-center rounded-2xl"
                style={{ color: ACCENT, backgroundColor: `rgba(${ACCENT_RGB}, 0.16)` }}
              >
                <FirstIcon className="size-5" strokeWidth={2} />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className="block text-[10px] font-bold tracking-[0.16em] uppercase"
                  style={{ color: ACCENT }}
                >
                  01 · Commencez ici
                </span>
                <span className="mt-0.5 block text-base font-bold text-brand-pearl md:text-lg">
                  {first.title}
                </span>
                <span className="mt-0.5 block text-sm leading-snug text-brand-mist">
                  {firstMeta.teaser}
                </span>
              </span>
              <ArrowRight
                className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
                style={{ color: ACCENT }}
              />
            </Link>
          </li>

          {rest.map((chapter, i) => {
            const meta = CHAPTER_META[chapter.id];
            const Icon = meta.icon;
            const n = String(i + 2).padStart(2, "0");
            return (
              <li key={chapter.id} className="home-reveal" style={revealDelay(i + 1)}>
                <Link
                  href={`/savoir/soeurs/${chapter.id}`}
                  className={cn(
                    "group flex h-full items-center gap-4 rounded-[1.4rem] border border-brand-line/30 bg-brand-panel/60 p-4 transition-colors md:p-5",
                    "hover:border-[rgba(var(--sister-accent-rgb),0.4)] hover:bg-brand-panel-elevated/60 active:bg-brand-panel-elevated/70"
                  )}
                >
                  <span className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl border border-brand-line/35 bg-brand-night-soft/80 text-brand-soft transition-colors group-hover:text-[var(--sister-accent)]">
                    <Icon className="size-5" strokeWidth={2} />
                    <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border border-brand-line/50 bg-brand-night px-1 text-[9px] font-bold text-brand-soft tabular-nums">
                      {n}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold tracking-[0.14em] text-brand-steel-400 uppercase">
                      {meta.theme}
                    </span>
                    <span className="mt-0.5 block font-bold text-brand-pearl transition-colors group-hover:text-[var(--sister-accent)]">
                      {chapter.title}
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-[13px] leading-snug text-brand-mist">
                      {meta.teaser}
                    </span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-brand-steel-400 transition-all group-hover:translate-x-0.5 group-hover:text-[var(--sister-accent)]" />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ——— VERSET ——— */}
      <figure
        className="relative overflow-hidden rounded-[1.75rem] border px-5 py-7 text-center md:px-10 md:py-9"
        style={{
          borderColor: `rgba(${ACCENT_RGB}, 0.2)`,
          backgroundColor: `rgba(${ACCENT_RGB}, 0.05)`,
        }}
      >
        <blockquote className="mx-auto max-w-2xl text-[0.95rem] leading-relaxed text-brand-soft italic md:text-lg">
          « Les croyants et les croyantes sont alliés les uns des autres. Ils
          commandent le convenable, interdisent le blâmable, accomplissent la
          prière et acquittent la zakat. »
        </blockquote>
        <figcaption
          className="mt-3 text-[11px] font-bold tracking-[0.16em] uppercase"
          style={{ color: ACCENT }}
        >
          Sourate At-Tawba, 9:71
        </figcaption>
      </figure>
    </main>
  );
}
