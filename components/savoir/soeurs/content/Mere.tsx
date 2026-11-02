"use client";

import { Baby } from "lucide-react";

import {
  ChapterHero,
  StoryCallout,
  StoryList,
  StoryPage,
  StoryScene,
} from "@/components/savoir/story-ui";

export function MereContent() {
  return (
    <StoryPage>
      <ChapterHero
        step={7}
        total={7}
        chip="Honneur"
        icon={Baby}
        title="La Mère"
        intro="Trois fois avant le père : la place de la mère en Islam n'a pas d'équivalent."
      />

      <StoryScene scene={1} title="Ta mère, ta mère, ta mère">
        <p>
          Un homme demanda au Prophète (ﷺ) : « Qui mérite le plus ma bonne
          compagnie ? »
        </p>
        <StoryCallout variant="quote" attribution="Rapporté par Al-Bukhârî et Muslim">
          « Ta mère. » — « Puis qui ? » — « Ta mère. » — « Puis qui ? » —
          « Ta mère. » — « Puis qui ? » — « Ton père. »
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={2} title="Ce que le Coran rappelle">
        <StoryCallout variant="quote" attribution="Sourate Luqmân, 31:14">
          « Nous avons commandé à l&apos;homme la bienfaisance envers ses
          parents ; sa mère l&apos;a porté, subissant pour lui peine sur
          peine. »
        </StoryCallout>
        <p>
          Grossesse, accouchement, allaitement : le Coran nomme ces épreuves
          (Sourate Al-Ahqâf, 46:15). Rien de ce que vous endurez n&apos;échappe
          à Allah.
        </p>
      </StoryScene>

      <StoryScene scene={3} title="Si vous êtes mère">
        <StoryList
          items={[
            {
              title: "Chaque nuit blanche compte",
              description: "Votre patience est une adoration, même quand personne ne la voit.",
            },
            {
              title: "Vous transmettez la foi",
              description: "Les premières invocations, les premières sourates : souvent, c'est vous.",
            },
            {
              title: "Prenez soin de vous",
              description: "Le repos et l'aide demandée ne sont pas une faiblesse.",
            },
          ]}
        />
        <StoryCallout variant="tip" title="Pour terminer">
          Que vous soyez fille, épouse, mère ou rien de tout cela encore, votre
          valeur auprès d&apos;Allah ne dépend que de votre cœur et de vos
          actes. Qu&apos;Allah vous honore ici-bas et dans l&apos;au-delà.
        </StoryCallout>
      </StoryScene>
    </StoryPage>
  );
}
