"use client";

import { Gem } from "lucide-react";

import {
  ChapterHero,
  StoryCallout,
  StoryList,
  StoryPage,
  StoryScene,
} from "@/components/savoir/story-ui";

export function HayaContent() {
  return (
    <StoryPage>
      <ChapterHero
        step={2}
        total={7}
        chip="Le cœur"
        icon={Gem}
        title="La Pudeur (Haya)"
        intro="Avant d'être un vêtement, la pudeur est un état du cœur."
      />

      <StoryScene scene={1} title="Une branche de la foi">
        <p>
          Le mot <span className="font-bold text-brand-warm">Haya</span> vient
          de la même racine que <em>hayât</em>, la vie. Un cœur pudique est un
          cœur vivant.
        </p>
        <StoryCallout variant="quote" attribution="Rapporté par Al-Bukhârî et Muslim">
          « La pudeur fait partie de la foi. »
        </StoryCallout>
        <StoryCallout variant="quote" attribution="Rapporté par Ibn Mâjah">
          « Chaque religion a un caractère, et le caractère de l&apos;Islam est
          la pudeur. »
        </StoryCallout>
        <StoryCallout variant="quote" attribution="Rapporté par Al-Bukhârî et Muslim">
          « La pudeur n&apos;apporte que du bien. »
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={2} title="Le Prophète (ﷺ), modèle de pudeur">
        <StoryCallout variant="quote" attribution="Rapporté par Al-Bukhârî et Muslim">
          « Le Prophète (ﷺ) était plus pudique qu&apos;une jeune fille vierge
          derrière son voile. Lorsqu&apos;il voyait une chose qui lui
          déplaisait, nous le reconnaissions sur son visage. »
        </StoryCallout>
        <p>
          L&apos;homme le plus courageux de son temps était aussi le plus
          pudique. La pudeur n&apos;est donc pas une faiblesse : c&apos;est une
          noblesse de caractère.
        </p>
      </StoryScene>

      <StoryScene scene={3} title="Pas seulement pour les femmes">
        <p>
          Dans la sourate An-Nûr, Allah s&apos;adresse{" "}
          <span className="font-bold text-brand-warm">d&apos;abord aux hommes</span>{" "}
          (24:30) : baisser le regard et préserver leur chasteté. Puis aux
          femmes (24:31), en commençant par
          les mêmes ordres.
        </p>
        <StoryCallout variant="tip" title="À retenir">
          La pudeur est une responsabilité partagée. Elle n&apos;est pas un
          fardeau posé sur les seules épaules de la femme.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={4} title="Une femme qui marchait avec pudeur">
        <p>
          Lorsque Moïse arriva à Madyan, il aida deux sœurs à abreuver leur
          troupeau. Puis l&apos;une d&apos;elles revint vers lui :
        </p>
        <StoryCallout variant="quote" attribution="Sourate Al-Qasas, 28:25">
          « Puis l&apos;une des deux vint à lui, d&apos;une démarche
          pudique, et dit : “Mon père t&apos;appelle pour te récompenser
          de nous avoir abreuvé le troupeau.” »
        </StoryCallout>
        <p>
          Sa pudeur ne l&apos;a pas empêchée de parler clairement. Et c&apos;est
          l&apos;une des deux sœurs qui conseilla ensuite à son père d&apos;engager Moïse :
          « Le meilleur à engager, c&apos;est celui qui est fort et digne de
          confiance » (28:26).
        </p>
        <StoryCallout variant="tip" title="À retenir">
          Le Coran honore la pudeur de leur démarche ET
          la sagesse de leur parole : la pudeur va de pair avec
          l&apos;assurance et le bon jugement.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={5} title="La pudeur envers Allah">
        <StoryCallout variant="quote" attribution="Rapporté par At-Tirmidhî">
          « Ayez envers Allah la pudeur qu&apos;Il mérite. […] Elle consiste à
          préserver la tête et ce qu&apos;elle contient, le ventre et ce
          qu&apos;il renferme, et à se souvenir de la mort et de ce que devient
          le corps dans la tombe. »
        </StoryCallout>
        <StoryList
          items={[
            {
              title: "La tête et ce qu'elle contient",
              description: "Les pensées, le regard, l'écoute, la langue.",
            },
            {
              title: "Le ventre et ce qu'il renferme",
              description: "Ne nourrir son corps que de licite, et garder sa chasteté.",
            },
            {
              title: "Le souvenir de la mort",
              description: "Se rappeler que l'on rencontrera Allah donne envie d'être digne devant Lui.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={6} title="La pudeur au quotidien">
        <StoryList
          items={[
            {
              title: "Le regard",
              description: "Baisser les yeux devant ce qui n'est pas permis, y compris sur un écran.",
            },
            {
              title: "La parole",
              description: "Une voix posée, des mots dignes, ni vulgarité ni médisance.",
            },
            {
              title: "Les réseaux",
              description: "Se demander avant de publier : est-ce que cela me ressemble devant Allah ?",
            },
            {
              title: "Les conversations privées",
              description: "Avec un homme étranger, rester dans le nécessaire et le respectueux, en message comme en vrai.",
            },
            {
              title: "La solitude",
              description: "La pudeur envers Allah, même quand personne ne regarde.",
            },
          ]}
        />
        <StoryCallout variant="warn" title="Le jour où elle disparaît">
          « Parmi les paroles des prophètes que les gens ont retenues : si tu
          n&apos;as pas de pudeur, fais ce que tu veux » (rapporté par
          Al-Bukhârî). Sans pudeur, plus rien ne retient l&apos;âme.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={7} title="Pudeur ne veut pas dire silence">
        <p>
          Les femmes des Ansâr venaient interroger le Prophète (ﷺ) sur les
          questions les plus intimes de la religion. Aïcha (رضي الله عنها)
          disait d&apos;elles :
        </p>
        <StoryCallout variant="quote" attribution="Rapporté par Muslim">
          « Quelles excellentes femmes que celles des Ansâr ! La pudeur ne les
          empêchait pas de s&apos;instruire dans la religion. »
        </StoryCallout>
        <StoryList
          items={[
            {
              title: "La pudeur",
              description: "Retient de ce qui déplaît à Allah.",
            },
            {
              title: "La timidité excessive",
              description: "Empêche de poser une question, de réclamer un droit ou de refuser une injustice. Celle-là n'est pas demandée.",
            },
          ]}
        />
        <StoryCallout variant="tip" title="À retenir">
          Poser une question sur ses règles, son mariage ou son corps
          n&apos;est pas un manque de pudeur : c&apos;est apprendre sa
          religion.
        </StoryCallout>
      </StoryScene>
    </StoryPage>
  );
}
