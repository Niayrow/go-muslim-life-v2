import type { ComponentType } from "react";

import { FinancesContent } from "@/components/savoir/soeurs/content/Finances";
import { HayaContent } from "@/components/savoir/soeurs/content/Haya";
import { HijabContent } from "@/components/savoir/soeurs/content/Hijab";
import { IntroContent } from "@/components/savoir/soeurs/content/Intro";
import { MariageContent } from "@/components/savoir/soeurs/content/Mariage";
import { MereContent } from "@/components/savoir/soeurs/content/Mere";
import { SavoirContent } from "@/components/savoir/soeurs/content/Savoir";
import type { SoeursChapterId } from "@/lib/savoir/soeurs-chapters";

export const SOEURS_CONTENT: Record<SoeursChapterId, ComponentType> = {
  intro: IntroContent,
  haya: HayaContent,
  hijab: HijabContent,
  savoir: SavoirContent,
  mariage: MariageContent,
  finances: FinancesContent,
  mere: MereContent,
};
