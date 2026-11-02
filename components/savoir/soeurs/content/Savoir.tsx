"use client";

import { GraduationCap } from "lucide-react";

import {
  ChapterHero,
  StoryCallout,
  StoryList,
  StoryPage,
  StoryScene,
} from "@/components/savoir/story-ui";

export function SavoirContent() {
  return (
    <StoryPage>
      <ChapterHero
        step={4}
        total={7}
        chip="Science"
        icon={GraduationCap}
        title="Le Droit au Savoir"
        intro="Apprendre n'est pas un privilège pour la femme musulmane : c'est une obligation."
      />

      <StoryScene scene={1} title="Une obligation pour toutes">
        <StoryCallout variant="quote" attribution="Rapporté par Ibn Mâjah">
          « La recherche de la science est une obligation pour tout musulman. »
        </StoryCallout>
        <p>
          Les savants sont unanimes : ce hadith concerne aussi bien les
          musulmanes que les musulmans. Apprendre sa prière, sa purification,
          son jeûne est un devoir pour chacune.
        </p>
      </StoryScene>

      <StoryScene scene={2} title="Un jour pour elles">
        <p>
          Les femmes vinrent dire au Prophète (ﷺ) : « Les hommes nous
          devancent auprès de toi, accorde-nous un jour. » Il leur fixa un jour
          où il venait les enseigner.
        </p>
        <p className="text-sm text-brand-mist">Rapporté par Al-Bukhârî.</p>
        <StoryCallout variant="tip" title="À retenir">
          Elles ont réclamé leur part de savoir — et le Prophète (ﷺ) la leur a
          donnée.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={3} title="Des savantes dans l'histoire">
        <StoryList
          items={[
            {
              title: "Aïcha (رضي الله عنها)",
              description: "L'une des plus grandes transmettrices de hadiths ; les Compagnons venaient la consulter.",
            },
            {
              title: "Umm Salama (رضي الله عنها)",
              description: "Réputée pour la sagesse de ses conseils et sa connaissance de la Sunna.",
            },
            {
              title: "Fâtima al-Fihriyya",
              description: "Fondatrice au IXe siècle de la mosquée-université Al-Qarawiyyîn à Fès.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={4} title="Par où commencer ?">
        <StoryList
          numbered
          items={[
            {
              title: "Les bases de la pratique",
              description: "Purification, prière, jeûne — les modules de cette app sont faits pour ça.",
            },
            {
              title: "Le Coran",
              description: "Quelques versets par jour, avec leur traduction.",
            },
            {
              title: "Un cercle de sœurs",
              description: "Un cours à la mosquée ou en ligne, avec une enseignante sérieuse.",
            },
          ]}
        />
      </StoryScene>
    </StoryPage>
  );
}
