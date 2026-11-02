"use client";

import { HandHeart } from "lucide-react";

import {
  ChapterHero,
  StoryCallout,
  StoryList,
  StoryPage,
  StoryScene,
} from "@/components/savoir/story-ui";

export function MariageContent() {
  return (
    <StoryPage>
      <ChapterHero
        step={5}
        total={7}
        chip="Union"
        icon={HandHeart}
        title="Mariage & Mahr"
        intro="Le mariage en Islam est un engagement d'affection et de miséricorde — et il ne se fait pas sans vous."
      />

      <StoryScene scene={1} title="Votre consentement est une condition">
        <StoryCallout variant="quote" attribution="Rapporté par Al-Bukhârî et Muslim">
          « La femme déjà mariée ne peut être mariée sans qu&apos;on la
          consulte, et la vierge ne peut être mariée sans qu&apos;on lui demande
          son accord. »
        </StoryCallout>
        <StoryCallout variant="warn" title="Le mariage forcé">
          Une jeune femme vint se plaindre au Prophète (ﷺ) que son père
          l&apos;avait mariée contre son gré : il lui laissa le choix
          d&apos;annuler ce mariage (rapporté par Abû Dâwûd). Forcer une femme
          à se marier n&apos;a rien d&apos;islamique.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={2} title="Le Mahr : un don qui vous appartient">
        <StoryCallout variant="quote" attribution="Sourate An-Nisâ', 4:4">
          « Et donnez aux épouses leur mahr, de bonne grâce. »
        </StoryCallout>
        <StoryList
          items={[
            {
              title: "C'est votre bien",
              description: "Le mahr est versé à l'épouse, pas à sa famille.",
            },
            {
              title: "Vous en fixez le montant",
              description: "Il peut être modeste ou important ; la Sunna encourage la facilité.",
            },
            {
              title: "Personne ne peut le reprendre",
              description: "Ni le mari, ni le père, sauf si vous le cédez librement.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={3} title="Le cœur du mariage">
        <StoryCallout variant="quote" attribution="Sourate Ar-Rûm, 30:21">
          « Et parmi Ses signes, Il a créé de vous, pour vous, des épouses pour
          que vous viviez en tranquillité avec elles, et Il a mis entre vous de
          l&apos;affection et de la bonté. »
        </StoryCallout>
        <StoryCallout variant="quote" attribution="Rapporté par At-Tirmidhî">
          « Le meilleur d&apos;entre vous est le meilleur envers sa famille, et
          je suis le meilleur d&apos;entre vous envers ma famille. »
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={4} title="Quand l'union devient impossible">
        <p>
          L&apos;Islam ne vous enferme pas dans un mariage malheureux. La femme
          peut demander la séparation (
          <span className="font-bold text-brand-warm">Khul&apos;</span>), comme
          l&apos;épouse de Thâbit ibn Qays qui l&apos;obtint du Prophète (ﷺ)
          (rapporté par Al-Bukhârî).
        </p>
        <StoryCallout variant="note" title="Une précision">
          Les détails (tuteur, procédure de séparation) varient selon les
          écoles. Consultez un imam ou un savant pour votre situation.
        </StoryCallout>
      </StoryScene>
    </StoryPage>
  );
}
