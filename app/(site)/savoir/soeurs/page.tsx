import type { Metadata } from "next";
import { Flower2 } from "lucide-react";

import { ModuleHub } from "@/components/savoir/module-hub";
import { SOEURS_CHAPTERS } from "@/lib/savoir/soeurs-chapters";
import { pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageSeo({
  title: "Espace Sœurs",
  description:
    "Un parcours pour les sœurs en 7 chapitres : pudeur, hijab, droit au savoir, mariage et mahr, biens et héritage, la mère.",
  path: "/savoir/soeurs",
});

export default function SavoirSoeursHubPage() {
  return (
    <ModuleHub
      badge={`Espace Sœurs · ${SOEURS_CHAPTERS.length} chapitres`}
      badgeIcon={Flower2}
      title="Espace Sœurs"
      description="La pudeur, le hijab et les droits que l'Islam accorde à la femme — un parcours écrit pour vous, ma sœur."
      startHref="/savoir/soeurs/intro"
      basePath="/savoir/soeurs"
      chapters={SOEURS_CHAPTERS}
    />
  );
}
