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
        <StoryCallout variant="quote" attribution="Sourate An-Nisâ', 4:1">
          « Ô hommes ! Craignez votre Seigneur qui vous a créés d&apos;un seul
          être, et a créé de celui-ci son épouse, et qui de ces deux-là a fait
          répandre beaucoup d&apos;hommes et de femmes. »
        </StoryCallout>
        <StoryCallout variant="quote" attribution="Rapporté par Abû Dâwûd et At-Tirmidhî">
          « Les femmes sont les sœurs jumelles des hommes. »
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
        <StoryCallout variant="tip" title="Le contexte de ce verset">
          Umm Salama (رضي الله عنها) demanda au Prophète (ﷺ) pourquoi le Coran
          parlait surtout des hommes. Peu après fut révélé le verset 33:35,
          qui nomme les croyantes une à une (rapporté par An-Nasâ&apos;î et
          Ahmad). Sa question a reçu une réponse du Ciel.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={3} title="Allah a entendu une femme">
        <p>
          Khawla bint Tha&apos;laba vint se plaindre au Prophète (ﷺ) de
          son mari, qui avait prononcé contre elle le <em>zihâr</em>, une formule
          de l&apos;époque qui la privait de son mariage sans la libérer. Elle insista, plaida sa
          cause, puis se tourna vers Allah. Une sourate entière commence par
          sa voix :
        </p>
        <StoryCallout variant="quote" attribution="Sourate Al-Mujâdala, 58:1">
          « Allah a bien entendu la parole de celle qui discutait avec toi au
          sujet de son époux et qui se plaignait à Allah. Allah entendait
          votre dialogue. »
        </StoryCallout>
        <p>
          Aïcha (رضي الله عنها) dira : « Gloire à Celui dont l&apos;ouïe
          embrasse toutes les voix ! J&apos;entendais Khawla, et une partie de
          ses paroles m&apos;échappait » — Allah, Lui, l&apos;a entendue tout
          entière (rapporté par Al-Bukhârî, en commentaire, et Ibn
          Mâjah).
        </p>
        <StoryCallout variant="tip" title="À retenir">
          Aucune de vos plaintes, aucune de vos douas n&apos;est trop petite
          pour Allah.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={4} title="Des femmes que le Coran honore">
        <StoryList
          items={[
            {
              title: "Maryam (عليها السلام)",
              description: "La seule femme nommée dans le Coran, qui porte une sourate à son nom : « Allah t'a élue et purifiée ; Il t'a élue au-dessus des femmes des mondes » (Âl 'Imrân, 3:42).",
            },
            {
              title: "Âsiya, l'épouse de Pharaon",
              description: "Donnée en exemple à tous les croyants, hommes et femmes : elle resta fidèle à Allah dans le palais du pire des tyrans (At-Tahrîm, 66:11).",
            },
            {
              title: "La mère de Moïse",
              description: "Allah lui inspira de confier son bébé au fleuve, et lui promit de le lui rendre. Promesse tenue (Al-Qasas, 28:7-13).",
            },
            {
              title: "La reine de Saba",
              description: "Une souveraine qui consultait ses conseillers et qui, devant la vérité, déclara : « Je me soumets avec Salomon à Allah, Seigneur des mondes » (An-Naml, 27:44).",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={5} title="Les premières de l'Islam">
        <p>
          L&apos;histoire de l&apos;Islam s&apos;ouvre avec des femmes en
          première ligne :
        </p>
        <StoryList
          items={[
            {
              title: "Khadija (رضي الله عنها), la première à croire",
              description: "Avant tout homme, elle crut au Prophète (ﷺ), le réconforta après la première révélation et mit sa fortune au service du message.",
            },
            {
              title: "Sumayya (رضي الله عنها), la première martyre",
              description: "Torturée pour sa foi à La Mecque, elle refusa de renier Allah jusqu'à son dernier souffle.",
            },
            {
              title: "Umm 'Umâra (رضي الله عنها)",
              description: "À la bataille d'Uhud, elle défendit le Prophète (ﷺ) l'épée à la main quand beaucoup avaient reculé.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={6} title="Ce que vous allez découvrir">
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
              title: "Le droit au savoir",
              description: "Apprendre est une obligation, et l'histoire est pleine de savantes.",
            },
            {
              title: "Le mariage et le mahr",
              description: "Votre consentement, vos droits, vos conditions.",
            },
            {
              title: "Les biens et l'héritage",
              description: "Votre argent vous appartient, et la loi d'Allah vous protège.",
            },
            {
              title: "La mère",
              description: "Une place que rien n'égale, et un message pour celles qui ne le sont pas.",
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
