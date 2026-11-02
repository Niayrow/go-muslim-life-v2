"use client";

import { Scale } from "lucide-react";

import {
  ChapterHero,
  StoryCallout,
  StoryList,
  StoryPage,
  StoryScene,
} from "@/components/savoir/story-ui";

export function FinancesContent() {
  return (
    <StoryPage>
      <ChapterHero
        step={6}
        total={7}
        chip="Indépendance"
        icon={Scale}
        title="Biens & Héritage"
        intro="Il y a quatorze siècles, l'Islam a donné à la femme ce que beaucoup de lois ne lui ont accordé que récemment : ses propres biens."
      />

      <StoryScene scene={1} title="Votre argent est à vous">
        <StoryList
          items={[
            {
              title: "Propriété",
              description: "Vous pouvez posséder, acheter, vendre et investir en votre nom.",
            },
            {
              title: "Travail",
              description: "Ce que vous gagnez vous appartient entièrement.",
            },
            {
              title: "Aucune obligation de dépense",
              description: "Vous n'êtes pas tenue de financer le foyer ; ce que vous donnez est une aumône récompensée.",
            },
          ]}
        />
        <StoryCallout variant="tip" title="Khadija (رضي الله عنها)">
          Première épouse du Prophète (ﷺ), elle était une commerçante respectée
          de La Mecque. C&apos;est elle qui employa Muhammad (ﷺ) dans ses
          caravanes, avant de lui proposer le mariage.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={2} title="La Nafaqa : le devoir du mari">
        <p>
          L&apos;entretien du foyer — logement, nourriture, vêtements — est une
          obligation pour le mari, selon ses moyens (Sourate At-Talâq, 65:7).
          C&apos;est un droit de l&apos;épouse, pas une faveur.
        </p>
      </StoryScene>

      <StoryScene scene={3} title="L'héritage">
        <StoryCallout variant="quote" attribution="Sourate An-Nisâ', 4:7">
          « Aux hommes revient une part de ce qu&apos;ont laissé les père et
          mère ainsi que les proches ; et aux femmes une part de ce qu&apos;ont
          laissé les père et mère ainsi que les proches. »
        </StoryCallout>
        <p>
          Dans certains cas, comme entre frère et sœur, la part du fils est le
          double de celle de la fille. Ce n&apos;est pas une question de valeur
          mais de charges :
        </p>
        <StoryList
          items={[
            {
              title: "Le frère doit dépenser",
              description: "Il paie le mahr et entretient sa famille, parfois aussi sa mère et ses sœurs.",
            },
            {
              title: "La sœur garde tout",
              description: "Sa part, son mahr et son salaire lui restent intégralement.",
            },
            {
              title: "Pas une règle générale",
              description: "Dans plusieurs situations, la femme hérite autant, voire plus, que l'homme.",
            },
          ]}
        />
      </StoryScene>
    </StoryPage>
  );
}
