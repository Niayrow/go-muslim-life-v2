import type { Metadata } from "next";

import { SoeursHub } from "@/components/savoir/soeurs/soeurs-hub";
import { pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageSeo({
  title: "Espace Sœurs",
  description:
    "Un parcours pour les sœurs en 7 chapitres : pudeur, hijab, droit au savoir, mariage et mahr, biens et héritage, la mère.",
  path: "/savoir/soeurs",
});

export default function SavoirSoeursHubPage() {
  return <SoeursHub />;
}
