"use client";

import { Sparkles } from "lucide-react";

import {
  ChapterHero,
  StoryCallout,
  StoryList,
  StoryPage,
  StoryScene,
} from "@/components/savoir/story-ui";

export function IntroContent() {
  return (
    <StoryPage>
      <ChapterHero
        step={1}
        total={7}
        chip="Bienvenue"
        icon={Sparkles}
        title="Honorée par Allah"
        intro="Avant les règles et les devoirs, il y a une vérité : Allah vous a créée, vous connaît et vous honore."
      />

      <StoryScene scene={1} title="Une même origine">
        <p>
          Le Coran ne commence pas par opposer l&apos;homme et la femme. Il
          rappelle qu&apos;ils viennent d&apos;une seule âme.
        </p>
        <StoryCallout
          variant="quote"
          attribution="Sourate An-Nisâ', 4:1"
        >
          « Ô hommes ! Craignez votre Seigneur qui vous a créés d&apos;un seul
          être, et a créé de celui-ci son épouse, et qui de ces deux-là a fait
          répandre beaucoup d&apos;hommes et de femmes. »
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={2} title="La même récompense">
        <p>
          Devant Allah, la valeur d&apos;une personne se mesure à sa piété, pas
          à son genre. Les femmes sont nommées une à une dans ce verset, aux
          côtés des hommes :
        </p>
        <StoryCallout variant="quote" attribution="Sourate Al-Ahzâb, 33:35">
          « Les musulmans et les musulmanes, les croyants et les croyantes […]
          Allah a préparé pour eux un pardon et une énorme récompense. »
        </StoryCallout>
        <StoryCallout variant="quote" attribution="Sourate An-Nahl, 16:97">
          « Quiconque, mâle ou femelle, fait une bonne œuvre tout en étant
          croyant, Nous lui ferons vivre une bonne vie. »
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={3} title="Ce que vous allez découvrir">
        <StoryList
          numbered
          items={[
            {
              title: "La pudeur (Haya)",
              description: "Une qualité du cœur, demandée à l'homme comme à la femme.",
            },
            {
              title: "Le hijab",
              description: "Ce que disent les versets, et comment vivre ce cheminement.",
            },
            {
              title: "Vos droits",
              description: "Savoir, mariage, mahr, biens, héritage — et la place de la mère.",
            },
          ]}
        />
        <StoryCallout variant="note" title="Une précision">
          Ce parcours donne les bases admises par la majorité des savants.
          Pour une situation personnelle, rapprochez-vous d&apos;un savant ou
          d&apos;une enseignante de confiance.
        </StoryCallout>
      </StoryScene>
    </StoryPage>
  );
}
