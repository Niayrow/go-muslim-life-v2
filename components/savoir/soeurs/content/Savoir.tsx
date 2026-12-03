"use client";

import { GraduationCap } from "lucide-react";

import {
  ChapterHero,
  StoryCallout,
  StoryList,
  StoryPage,
  StoryScene,
} from "@/components/savoir/story-ui";

export function SavoirContent() {
  return (
    <StoryPage>
      <ChapterHero
        step={4}
        total={7}
        chip="Science"
        icon={GraduationCap}
        title="Le Droit au Savoir"
        intro="Apprendre n'est pas un privilège pour la femme musulmane : c'est une obligation."
      />

      <StoryScene scene={1} title="Le premier mot : « Lis ! »">
        <p>
          La toute première révélation n&apos;est ni un interdit ni un rituel,
          mais un appel à apprendre :
        </p>
        <StoryCallout variant="quote" attribution="Sourate Al-'Alaq, 96:1-5">
          « Lis, au nom de ton Seigneur qui a créé […] qui a enseigné par la
          plume, a enseigné à l&apos;homme ce qu&apos;il ne savait pas. »
        </StoryCallout>
        <StoryCallout variant="quote" attribution="Sourate Az-Zumar, 39:9">
          « Sont-ils égaux, ceux qui savent et ceux qui ne savent pas ? »
        </StoryCallout>
        <p>
          La seule chose qu&apos;Allah ait demandé à Son Prophète (ﷺ) de
          réclamer en plus, c&apos;est le savoir : « Et dis : Seigneur,
          accrois mes connaissances » (Tâ-Hâ, 20:114).
        </p>
      </StoryScene>

      <StoryScene scene={2} title="Une obligation pour toutes">
        <StoryCallout variant="quote" attribution="Rapporté par Ibn Mâjah">
          « La recherche de la science est une obligation pour tout musulman. »
        </StoryCallout>
        <p>
          Les savants sont unanimes : ce hadith concerne aussi bien les
          musulmanes que les musulmans. Apprendre sa prière, sa purification,
          son jeûne est un devoir pour chacune.
        </p>
        <StoryCallout variant="quote" attribution="Rapporté par Muslim">
          « Celui qui emprunte un chemin pour y rechercher une science, Allah
          lui facilite par cela un chemin vers le Paradis. »
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={3} title="Un jour pour elles">
        <p>
          Les femmes vinrent dire au Prophète (ﷺ) : « Les hommes nous
          devancent auprès de toi, accorde-nous un jour. » Il leur fixa un jour
          où il venait les enseigner.
        </p>
        <p className="text-sm text-brand-mist">Rapporté par Al-Bukhârî.</p>
        <StoryCallout variant="tip" title="À retenir">
          Elles ont réclamé leur part de savoir — et le Prophète (ﷺ) la leur a
          donnée.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={4} title="Aïcha, l'enseignante des Compagnons">
        <p>
          Plus de deux mille hadiths nous sont parvenus par Aïcha (رضي الله
          عنها). Les plus grands Compagnons venaient lui soumettre leurs
          questions :
        </p>
        <StoryCallout variant="quote" attribution="Abû Mûsâ al-Ash'arî, rapporté par At-Tirmidhî">
          « Jamais une question ne nous a posé de difficulté, à nous les
          Compagnons du Messager d&apos;Allah (ﷺ), sans que nous trouvions
          chez Aïcha une connaissance à son sujet. »
        </StoryCallout>
        <p>
          Elle n&apos;hésitait pas non plus à corriger un Compagnon qui avait
          mal compris un hadith, en citant le Coran à l&apos;appui.
        </p>
      </StoryScene>

      <StoryScene scene={5} title="Des savantes dans l'histoire">
        <StoryList
          items={[
            {
              title: "Umm Salama (رضي الله عنها)",
              description: "Réputée pour la sagesse de ses conseils et sa connaissance de la Sunna. Son avis apaisa les Compagnons à Hudaybiyya.",
            },
            {
              title: "Ash-Shifâ' bint 'Abdillâh",
              description: "Elle savait écrire, ce qui était rare, et le Prophète (ﷺ) lui demanda de l'enseigner à Hafsa (rapporté par Abû Dâwûd).",
            },
            {
              title: "Umm ad-Dardâ'",
              description: "Elle enseignait le hadith et le fiqh à la mosquée de Damas ; le calife lui-même assistait à ses cours.",
            },
            {
              title: "Karîma al-Marwaziyya",
              description: "Au XIe siècle, l'une des transmettrices les plus fiables du Sahîh d'Al-Bukhârî.",
            },
            {
              title: "Fâtima al-Fihriyya",
              description: "Fondatrice au IXe siècle de la mosquée-université Al-Qarawiyyîn à Fès, l'une des plus anciennes du monde encore en activité.",
            },
          ]}
        />
        <StoryCallout variant="tip" title="Le saviez-vous ?">
          De grands savants comme Ibn &apos;Asâkir ou Ibn Hajar ont compté de
          nombreuses femmes parmi leurs professeurs.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={6} title="Et les études profanes ?">
        <p>
          Le savoir utile ne s&apos;arrête pas à la religion. La communauté a
          besoin de médecins, de sages-femmes, d&apos;enseignantes, de
          juristes… et de femmes pour soigner et accompagner les femmes. Pour
          les savants, maîtriser ces sciences est une obligation collective
          (<em>fard kifâya</em>).
        </p>
        <StoryCallout variant="note" title="Rufayda al-Aslamiyya">
          À l&apos;époque du Prophète (ﷺ), elle dressait une tente près de la
          mosquée de Médine pour soigner les blessés. Elle est souvent
          considérée comme l&apos;une des premières infirmières de
          l&apos;Islam.
        </StoryCallout>
      </StoryScene>

      <StoryScene scene={7} title="Par où commencer ?">
        <StoryList
          numbered
          items={[
            {
              title: "Les bases de la pratique",
              description: "Purification, prière, jeûne — les modules de cette app sont faits pour ça.",
            },
            {
              title: "Les règles propres aux femmes",
              description: "Menstrues, lochies, ghusl : la purification a un chapitre dédié.",
            },
            {
              title: "Le Coran",
              description: "Quelques versets par jour, avec leur traduction et leur explication (tafsîr).",
            },
            {
              title: "Un cercle de sœurs",
              description: "Un cours à la mosquée ou en ligne, avec une enseignante sérieuse.",
            },
          ]}
        />
      </StoryScene>

      <StoryScene scene={8} title="Bien apprendre">
        <StoryList
          items={[
            {
              title: "Un peu, mais chaque jour",
              description: "« L'œuvre la plus aimée d'Allah est celle qui est régulière, même si elle est peu » (Al-Bukhârî et Muslim).",
            },
            {
              title: "Vérifiez vos sources",
              description: "Une vidéo ou une publication n'est pas une fatwa. Cherchez la référence : verset, hadith authentique, avis d'un savant reconnu.",
            },
            {
              title: "Notez et révisez",
              description: "Un petit carnet suffit : ce que vous avez appris, la source, ce qu'il vous reste à demander.",
            },
            {
              title: "Mettez en pratique",
              description: "Le savoir qui ne change rien à vos actes est un savoir qui s'oublie.",
            },
          ]}
        />
        <StoryCallout variant="tip" title="Une invocation à garder">
          « Allâhumma inni as&apos;aluka &apos;ilman nâfi&apos;an » — Ô Allah,
          je Te demande une science utile (rapporté par Ibn Mâjah).
        </StoryCallout>
      </StoryScene>
    </StoryPage>
  );
}
