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
      </StoryScene>

      <StoryScene scene={2} title="Pas seulement pour les femmes">
        <p>
          Dans la sourate An-Nûr, Allah s&apos;adresse{" "}
          <span className="font-bold text-brand-warm">d&apos;abord aux hommes</span>{" "}
          (24:30) : baisser le regard et préserver leur chasteté. Puis aux
          femmes (24:31), avec les mêmes mots.
        </p>
        <StoryCallout variant="tip" title="À retenir">
          La pudeur est une responsabilité partagée. Elle n&apos;est pas un
          fardeau posé sur les seules épaules de la femme.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={3} title="La pudeur au quotidien">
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
              title: "La solitude",
              description: "La pudeur envers Allah, même quand personne ne regarde.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={4} title="Pudeur ne veut pas dire silence">
        <p>
          Les femmes des Ansâr venaient interroger le Prophète (ﷺ) sur les
          questions les plus intimes de la religion. Aïcha (رضي الله عنها)
          disait d&apos;elles :
        </p>
        <StoryCallout variant="quote" attribution="Rapporté par Muslim">
          « Quelles excellentes femmes que celles des Ansâr ! La pudeur ne les
          empêchait pas de s&apos;instruire dans la religion. »
        </StoryCallout>
      </StoryScene>
    </StoryPage>
  );
}
