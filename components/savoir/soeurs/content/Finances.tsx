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
        <StoryCallout variant="quote" attribution="Sourate An-Nisâ', 4:32">
          « Aux hommes la part qu&apos;ils ont acquise, et aux femmes la part
          qu&apos;elles ont acquise. »
        </StoryCallout>
        <StoryList
          items={[
            {
              title: "Propriété",
              description: "Vous pouvez posséder, acheter, vendre et investir en votre nom, sans l'autorisation de quiconque.",
            },
            {
              title: "Travail",
              description: "Ce que vous gagnez vous appartient entièrement.",
            },
            {
              title: "Votre nom",
              description: "En Islam, la femme mariée garde le nom de son père : son identité, comme ses biens, reste la sienne.",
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
        <StoryCallout variant="quote" attribution="Sourate At-Talâq, 65:7">
          « Que celui qui est aisé dépense selon sa fortune, et que celui dont
          les biens sont restreints dépense selon ce qu&apos;Allah lui a
          accordé. »
        </StoryCallout>
        <p>
          L&apos;entretien du foyer — logement, nourriture, vêtements, soins —
          est une obligation pour le mari, selon ses moyens. C&apos;est un
          droit de l&apos;épouse, pas une faveur, même si elle gagne plus que
          lui.
        </p>
      </StoryScene>

      <StoryScene scene={3} title="Donner, par choix : une double récompense">
        <p>
          Zaynab, l&apos;épouse d&apos;Ibn Mas&apos;ûd, avait ses propres
          revenus. Elle demanda au Prophète (ﷺ) si elle pouvait donner son
          aumône à son mari et aux orphelins dont elle s&apos;occupait.
        </p>
        <StoryCallout variant="quote" attribution="Rapporté par Al-Bukhârî et Muslim">
          « Oui, et elle a deux récompenses : la récompense des liens de
          parenté et la récompense de l&apos;aumône. »
        </StoryCallout>
        <StoryCallout variant="tip" title="À retenir">
          Aider votre foyer avec votre argent est un acte généreux et
          récompensé, jamais une obligation que l&apos;on peut exiger de vous.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={4} title="La zakat sur vos biens">
        <p>
          Puisque vos biens vous appartiennent, la zakat sur ces biens vous
          concerne aussi : épargne, or, argent ou marchandises, dès qu&apos;ils
          atteignent le seuil (nisab) pendant une année lunaire.
        </p>
        <StoryCallout variant="note" title="Et les bijoux portés ?">
          Les savants divergent : l&apos;école hanafite impose la zakat sur
          l&apos;or et l&apos;argent portés en bijoux ; la majorité des autres
          écoles l&apos;en dispense pour un usage personnel raisonnable. Par
          précaution, beaucoup de sœurs choisissent de la payer. Le module
          Zakat vous aide à faire le calcul.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={5} title="L'héritage">
        <StoryCallout variant="quote" attribution="Sourate An-Nisâ', 4:7">
          « Aux hommes revient une part de ce qu&apos;ont laissé les père et
          mère ainsi que les proches ; et aux femmes une part de ce qu&apos;ont
          laissé les père et mère ainsi que les proches. »
        </StoryCallout>
        <p>
          À une époque où, dans bien des sociétés, la femme ne recevait rien —
          ou faisait même partie de l&apos;héritage —, ce verset lui a donné
          une part fixée par Allah Lui-même, que personne ne peut lui retirer.
        </p>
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
              description: "Dans plusieurs situations, la femme hérite autant que l'homme (le père et la mère reçoivent chacun un sixième si le défunt a des enfants, An-Nisâ', 4:11), voire plus.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={6} title="Testament et donations">
        <p>
          En plus des parts fixées, chacun peut léguer jusqu&apos;à un tiers de
          ses biens à des personnes qui n&apos;héritent pas (ou à des œuvres),
          comme le Prophète (ﷺ) l&apos;indiqua à Sa&apos;d : « Le tiers, et le
          tiers c&apos;est beaucoup » (rapporté par Al-Bukhârî et Muslim).
        </p>
        <StoryCallout variant="note" title="En France">
          Le droit civil français s&apos;applique par défaut à une succession
          et ses règles diffèrent des parts islamiques. Pour organiser votre
          succession conformément à votre foi, consultez à la fois un notaire
          et une personne de science.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={7} title="En cas de séparation">
        <StoryList
          items={[
            {
              title: "Vos biens restent les vôtres",
              description: "Ce que vous possédiez avant ou pendant le mariage vous appartient.",
            },
            {
              title: "Votre mahr, selon le cas",
              description: "Si le mari divorce, il vous reste, y compris la partie différée qui devient exigible. En cas de khul' (séparation demandée par l'épouse), il est en général rendu au mari.",
            },
            {
              title: "Un don de séparation",
              description: "« Les divorcées ont droit à une jouissance convenable » (Al-Baqara, 2:241) : un don du mari selon ses moyens.",
            },
            {
              title: "L'entretien des enfants",
              description: "Il reste à la charge du père, quelle que soit la garde.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={8} title="Conseils pratiques">
        <StoryList
          numbered
          items={[
            {
              title: "Ayez un compte à votre nom",
              description: "Pour garder la maîtrise de votre argent, quoi qu'il arrive.",
            },
            {
              title: "Gardez une trace",
              description: "Si vous prêtez de l'argent ou financez un achat commun, notez-le : « Lorsque vous contractez une dette à échéance déterminée, mettez-la par écrit » (Al-Baqara, 2:282).",
            },
            {
              title: "Conservez vos documents",
              description: "Contrat de mariage, acte du mahr, titres de propriété, fiches de paie.",
            },
            {
              title: "Évitez l'intérêt (ribâ)",
              description: "Pour l'épargne comme pour les achats, renseignez-vous sur les solutions licites.",
            },
          ]}
        />
      </StoryScene>
    </StoryPage>
  );
}
