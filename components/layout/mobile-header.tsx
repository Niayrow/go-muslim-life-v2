"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

import { BrandLogo } from "@/components/layout/brand-logo";
import { PrayerNavInset } from "@/components/prayer/prayer-nav-inset";
import { isSoeursPath } from "@/lib/savoir/soeurs-chapters";

export function MobileHeader() {
  const pathname = usePathname();

  // Espace Sœurs : en-tête compact qui défile avec la page (pas collé en haut),
  // sans horaires de prière, avec une sortie vers le Savoir.
  if (isSoeursPath(pathname)) {
    return (
      <header className="shell-mobile-only theme-sisters mx-4 mt-3">
        <div className="flex h-10 items-center justify-between">
          <Link href="/" aria-label="Accueil GoMuslimLife" className="flex items-center gap-2">
            <span className="relative size-6 shrink-0 overflow-hidden rounded-full ring-1 ring-brand-gold-400/25">
              <BrandLogo size={24} priority />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-warm/80">
              Espace Sœurs
            </span>
          </Link>
          <Link
            href="/savoir"
            aria-label="Quitter l'Espace Sœurs"
            className="grid size-9 place-items-center rounded-full text-brand-mist transition-colors hover:bg-white/5 hover:text-brand-pearl"
          >
            <X className="size-4" />
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="shell-mobile-only mobile-header-chrome sticky top-3 z-30 mx-3 mt-3">
      <div className="flex h-14 items-center justify-between px-1">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative size-8 shrink-0 overflow-hidden rounded-full ring-1 ring-brand-gold-400/25">
            <BrandLogo size={32} priority />
          </span>
          <span className="nav-brand-shine text-sm font-bold tracking-tight">
            GoMuslimLife
          </span>
        </Link>
        <Link
          href="/settings"
          className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-brand-mist transition-colors hover:bg-white/5 hover:text-brand-pearl"
        >
          Réglages
        </Link>
      </div>

      <PrayerNavInset variant="mobile" />
    </header>
  );
}
