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

      <StoryScene scene={2} title="Le Paradis à ses pieds">
        <p>
          Un jeune homme, Jâhima, vint demander au Prophète (ﷺ) la permission
          de partir combattre. Il lui demanda : « As-tu encore ta mère ? » —
          « Oui. »
        </p>
        <StoryCallout variant="quote" attribution="Rapporté par An-Nasâ'î et Ibn Mâjah">
          « Reste auprès d&apos;elle, car le Paradis est sous ses pieds. »
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={3} title="Ce que le Coran rappelle">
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
        <StoryCallout variant="quote" attribution="Sourate Al-Isrâ', 17:24">
          « Et dis : Ô mon Seigneur, fais-leur miséricorde comme ils
          m&apos;ont élevé tout petit. »
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={4} title="Des mères dans le Coran et la Sunna">
        <StoryList
          items={[
            {
              title: "Hâjar, la mère d'Ismâ'îl",
              description: "Seule dans une vallée aride, elle courut sept fois entre Safâ et Marwa pour trouver de l'eau à son bébé. Chaque pèlerin refait ses pas : l'effort d'une mère est devenu un rite (récit rapporté par Al-Bukhârî).",
            },
            {
              title: "La mère de Moïse",
              description: "Allah lui rendit son fils « afin que son œil se réjouisse, qu'elle ne s'attriste pas et qu'elle sache que la promesse d'Allah est vérité » (Al-Qasas, 28:13).",
            },
            {
              title: "Maryam dans la douleur",
              description: "Seule au moment de l'accouchement, elle reçut cette consolation : « Secoue vers toi le tronc du palmier […] Mange, bois et que ton œil se réjouisse » (Maryam, 19:25-26).",
            },
          ]}
        />
        <StoryCallout variant="tip" title="À retenir">
          Allah a vu la fatigue, la peur et la solitude de ces mères — et Il y
          a répondu. Il voit aussi les vôtres.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={5} title="Si vous êtes mère">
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
              title: "Éduquer, c'est aussi aimer",
              description: "Le Prophète (ﷺ) embrassait ses petits-enfants et disait : « Celui qui ne fait pas miséricorde ne reçoit pas de miséricorde » (Al-Bukhârî et Muslim).",
            },
            {
              title: "Prenez soin de vous",
              description: "Le repos, l'aide demandée et le soutien psychologique ne sont pas une faiblesse. Le baby-blues et la dépression post-partum existent : parlez-en à un médecin.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={6} title="Une mère qui ne partage pas votre foi">
        <p>
          Asmâ&apos;, la fille d&apos;Abû Bakr, reçut la visite de sa mère,
          restée attachée au polythéisme. Elle demanda au Prophète (ﷺ) si elle
          devait garder le lien avec elle.
        </p>
        <StoryCallout variant="quote" attribution="Rapporté par Al-Bukhârî et Muslim">
          « Oui, garde de bons rapports avec ta mère. »
        </StoryCallout>
        <p>
          Le Coran le confirme : même face à des parents qui poussent vers ce
          qu&apos;Allah n&apos;agrée pas, « reste avec eux ici-bas de façon
          convenable » (Luqmân, 31:15). La bienfaisance envers sa mère ne
          dépend pas de sa religion.
        </p>
      </StoryScene>

      <StoryScene scene={7} title="Après son départ">
        <p>
          La bienfaisance continue après la mort. Un homme dit au Prophète
          (ﷺ) que sa mère était morte subitement, et demanda s&apos;il pouvait
          faire l&apos;aumône pour elle : « Oui » (rapporté par Al-Bukhârî et
          Muslim).
        </p>
        <StoryList
          items={[
            {
              title: "Invoquer pour elle",
              description: "Chaque doua est un cadeau qui lui parvient.",
            },
            {
              title: "Donner en son nom",
              description: "Une aumône, un puits, un Coran offert : une aumône continue.",
            },
            {
              title: "Honorer ses proches",
              description: "Garder le lien avec ses amies et sa famille fait partie de la bonté envers elle.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={8} title="Si vous n'êtes pas mère">
        <p>
          Aïcha (رضي الله عنها) n&apos;a jamais eu d&apos;enfant. Pourtant,
          Allah a fait d&apos;elle — comme de toutes les épouses du Prophète
          (ﷺ) — une « mère des croyants » (Al-Ahzâb, 33:6), et des
          générations entières ont appris leur religion grâce à elle.
        </p>
        <StoryCallout variant="tip" title="À retenir">
          L&apos;attente, l&apos;infertilité ou le célibat ne retirent rien à
          votre valeur. Votre tendresse peut nourrir une famille, des élèves,
          des orphelins, une communauté entière.
        </StoryCallout>
        <StoryCallout variant="note" title="Si vous avez perdu un enfant">
          Le Prophète (ﷺ) a promis à la mère qui perd des enfants en bas âge
          et patiente que ceux-ci seront pour elle un rempart contre le Feu
          (rapporté par Al-Bukhârî et Muslim). Votre chagrin est vu, et il
          n&apos;est pas perdu.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={9} title="Pour terminer ce parcours">
        <StoryCallout variant="tip" title="Un dernier mot">
          Que vous soyez fille, épouse, mère ou rien de tout cela encore, votre
          valeur auprès d&apos;Allah ne dépend que de votre cœur et de vos
          actes. Qu&apos;Allah vous honore ici-bas et dans l&apos;au-delà.
        </StoryCallout>
      </StoryScene>
    </StoryPage>
  );
}
