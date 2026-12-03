"use client";

import { Flower2 } from "lucide-react";

import {
  ChapterHero,
  StoryCallout,
  StoryList,
  StoryPage,
  StoryScene,
} from "@/components/savoir/story-ui";

export function HijabContent() {
  return (
    <StoryPage>
      <ChapterHero
        step={3}
        total={7}
        chip="Adoration"
        icon={Flower2}
        title="Le Hijab"
        intro="Pas seulement « il faut le porter » : comprendre pourquoi Allah l'a prescrit, et ce qu'il change concrètement."
      />

      <StoryScene scene={1} title="Ce que disent les versets">
        <StoryCallout variant="quote" attribution="Sourate An-Nûr, 24:31">
          « Et dis aux croyantes de baisser leurs regards, de garder leur
          chasteté, et de ne montrer de leurs atours que ce qui en paraît, et
          qu&apos;elles rabattent leur voile sur leurs poitrines ; et
          qu&apos;elles ne montrent leurs atours qu&apos;à leurs époux, ou à
          leurs pères […] »
        </StoryCallout>
        <StoryCallout variant="quote" attribution="Sourate Al-Ahzâb, 33:59">
          « Ô Prophète ! Dis à tes épouses, à tes filles et aux femmes des
          croyants de ramener sur elles leurs grands voiles : elles en seront
          plus vite reconnues et éviteront d&apos;être offensées. »
        </StoryCallout>
        <StoryCallout variant="note" title="Une obligation">
          Se couvrir devant les hommes étrangers est une obligation sur
          laquelle les savants des quatre écoles sont unanimes. Ce qui varie
          entre eux, ce sont certains détails (le visage, les mains), pas le
          principe.
        </StoryCallout>
        <p>
          Ces deux versets ne donnent pas seulement un ordre : ils en donnent
          aussi les raisons. Les voici, une par une.
        </p>
      </StoryScene>

      <StoryScene scene={2} title="Raison 1 : un acte d'amour envers Allah">
        <p>
          La première raison est la plus simple : c&apos;est Allah qui le
          demande. Le musulman prie cinq fois par jour sans connaître toute la
          sagesse de chaque geste — parce qu&apos;il fait confiance à Celui qui
          l&apos;a créé.
        </p>
        <StoryCallout variant="quote" attribution="Sourate Al-Ahzâb, 33:36">
          « Il n&apos;appartient pas à un croyant ou à une croyante, une fois
          qu&apos;Allah et Son messager ont décidé d&apos;une chose, d&apos;avoir
          encore le choix dans leur façon d&apos;agir. »
        </StoryCallout>
        <StoryCallout variant="tip" title="Concrètement">
          Chaque matin où vous le mettez est une adoration renouvelée. Ce
          n&apos;est pas un geste unique, c&apos;est une récompense qui
          s&apos;inscrit chaque jour, à chaque sortie.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={3} title="Raison 2 : être reconnue">
        <p>
          « Elles en seront plus vite reconnues » : le hijab dit, sans un mot,
          qui vous êtes. Les commentateurs du Coran
          l&apos;expliquent ainsi : reconnues comme des femmes dignes et
          chastes, que l&apos;on n&apos;importune pas. Il affiche aussi votre
          foi là où vous passez.
        </p>
        <StoryList
          items={[
            {
              title: "Une identité assumée",
              description: "Vous êtes reconnue comme croyante, au travail, dans la rue, à l'école.",
            },
            {
              title: "Un rappel pour vous-même",
              description: "Il vous rappelle qui vous représentez avant une parole ou un acte que vous regretteriez.",
            },
            {
              title: "Une invitation",
              description: "Beaucoup de gens découvrent l'Islam en posant une simple question sur le voile.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={4} title="Raison 3 : être protégée">
        <p>
          « Et éviteront d&apos;être offensées » : le verset parle
          explicitement de protection. Le hijab met une distance, il signale
          que vous n&apos;êtes pas disponible au regard ou aux avances.
        </p>
        <StoryCallout variant="note" title="Une nuance importante">
          Le hijab n&apos;excuse jamais celui qui agresse : la faute revient
          toujours à l&apos;agresseur, et Allah ordonne d&apos;abord aux hommes
          de baisser le regard (24:30). Le hijab est une protection
          supplémentaire, pas une condition pour être respectée.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={5} title="Raison 4 : être jugée sur qui vous êtes">
        <p>
          Dans un monde qui évalue la femme d&apos;abord sur son corps, le
          hijab renverse la question : on vous écoute pour votre esprit, votre
          caractère, vos compétences.
        </p>
        <StoryList
          items={[
            {
              title: "Moins de pression sur l'apparence",
              description: "Vous n'avez pas à répondre aux standards de beauté imposés par la mode et les réseaux.",
            },
            {
              title: "Une beauté réservée",
              description: "Le verset 24:31 ne cache pas votre beauté : il choisit qui la voit — votre mari, votre famille proche.",
            },
            {
              title: "Une valeur qui ne dépend pas du regard",
              description: "Votre dignité n'est pas indexée sur l'approbation des autres.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={6} title="Raison 5 : la pureté des cœurs">
        <p>
          La pudeur protège les deux côtés : celle qui la porte et ceux qui la
          croisent. Une société où le regard est apaisé est une société où les
          cœurs sont plus purs et les familles mieux protégées.
        </p>
        <StoryCallout variant="quote" attribution="Sourate Al-A'râf, 7:26">
          « Ô enfants d&apos;Adam ! Nous avons fait descendre sur vous un
          vêtement pour cacher votre nudité, ainsi que des parures. Mais le
          vêtement de la piété, voilà qui est meilleur. »
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={7} title="L'exemple des premières croyantes">
        <p>
          Aïcha (رضي الله عنها) raconte que lorsque le verset « qu&apos;elles
          rabattent leur voile sur leurs poitrines » fut révélé, les femmes
          déchirèrent le bas de leurs tuniques pour s&apos;en couvrir aussitôt
          (rapporté par Al-Bukhârî).
        </p>
        <StoryCallout variant="tip" title="À retenir">
          Elles n&apos;ont pas attendu d&apos;avoir toutes les explications :
          elles ont vu dans ce verset un honneur, pas une contrainte.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={8} title="Les conditions du vêtement">
        <p>
          Selon la majorité des savants, la tenue de la femme devant les hommes
          étrangers répond à quelques conditions simples :
        </p>
        <StoryList
          numbered
          items={[
            {
              title: "Couvrir le corps",
              description: "Tout le corps, à l'exception du visage et des mains selon l'avis majoritaire.",
            },
            {
              title: "Ne pas être transparent",
              description: "Le tissu ne doit pas laisser voir ce qu'il couvre.",
            },
            {
              title: "Être ample",
              description: "Ne pas mouler les formes du corps.",
            },
            {
              title: "Ne pas attirer les regards",
              description: "Le but est la discrétion, pas l'ostentation.",
            },
            {
              title: "Ne pas être parfumée",
              description: "Le Prophète (ﷺ) a mis en garde la femme qui se parfume pour que des hommes étrangers sentent son parfum (Abû Dâwûd, At-Tirmidhî, An-Nasâ'î).",
            },
            {
              title: "Ne pas imiter la tenue des hommes",
              description: "Le Prophète (ﷺ) a maudit les femmes qui imitent les hommes, et les hommes qui imitent les femmes (Al-Bukhârî).",
            },
          ]}
        />
        <StoryCallout variant="note" title="Le niqab">
          Couvrir le visage est un sujet de divergence entre les savants :
          obligatoire pour certains, recommandé pour d&apos;autres. Les deux
          avis sont respectables.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={9} title="Ce que le hijab n'est pas">
        <StoryList
          items={[
            {
              title: "Pas une soumission aux hommes",
              description: "C'est un ordre d'Allah, adressé à la croyante elle-même. Porté seulement par contrainte, sans conviction, il perd son sens d'adoration : il se transmet avec douceur et pédagogie.",
            },
            {
              title: "Pas un frein à la réussite",
              description: "Khadija était commerçante, Aïcha enseignait aux Compagnons : la pudeur n'a jamais empêché l'action.",
            },
            {
              title: "Pas la mesure de toute la foi",
              description: "Le porter est une obéissance, mais la foi se mesure aussi au cœur, à la prière et au caractère. Personne n'a à juger une sœur qui ne le porte pas encore : le jugement appartient à Allah.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={10} title="Si vous n'êtes pas encore prête">
        <p>
          Beaucoup de sœurs vivent le hijab comme un chemin, avec ses doutes,
          ses peurs et ses victoires. Le hijab reste
          une obligation, et chaque pas vers lui compte devant Allah : Il aime
          celles qui s&apos;efforcent et reviennent vers Lui.
        </p>
        <StoryList
          items={[
            {
              title: "Commencez par l'intention",
              description: "Le porter pour Allah, pas pour le regard des gens.",
            },
            {
              title: "Demandez de l'aide",
              description: "Faites des douas, entourez-vous de sœurs qui vous soutiennent.",
            },
            {
              title: "Soyez douce avec vous-même",
              description: "Un pas sincère vaut mieux que la perfection affichée.",
            },
          ]}
        />
      </StoryScene>
    </StoryPage>
  );
}
