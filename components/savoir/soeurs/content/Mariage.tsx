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
        intro="Le mariage en Islam est un contrat sacré d'affection et de miséricorde. Il vous donne des droits précis — et il ne se fait jamais sans votre accord."
      />

      {/* 1 — Le sens */}
      <StoryScene scene={1} title="Un signe d'Allah, pas une simple formalité">
        <StoryCallout variant="quote" attribution="Sourate Ar-Rûm, 30:21">
          « Et parmi Ses signes, Il a créé de vous, pour vous, des épouses pour
          que vous viviez en tranquillité avec elles, et Il a mis entre vous de
          l&apos;affection et de la bonté. »
        </StoryCallout>
        <p>
          Le Coran décrit les époux avec une image d&apos;une grande douceur :
          chacun est le vêtement de l&apos;autre. Le vêtement protège, réchauffe,
          embellit et couvre les défauts.
        </p>
        <StoryCallout variant="quote" attribution="Sourate Al-Baqara, 2:187">
          « Elles sont un vêtement pour vous et vous êtes un vêtement pour
          elles. »
        </StoryCallout>
        <StoryCallout variant="tip" title="À retenir">
          Le mariage est une adoration : la tendresse, le soutien et même les
          gestes du quotidien entre époux sont récompensés lorsqu&apos;ils sont
          faits pour Allah.
        </StoryCallout>
      </StoryScene>

      {/* 2 — Choisir */}
      <StoryScene scene={2} title="Bien choisir son époux">
        <p>
          Le Prophète (ﷺ) a donné aux familles un critère clair pour accueillir
          un prétendant : sa religion et son caractère, avant l&apos;argent ou
          le statut.
        </p>
        <StoryCallout variant="quote" attribution="Rapporté par At-Tirmidhî">
          « Si vient à vous quelqu&apos;un dont vous agréez la religion et le
          caractère, alors mariez-le. »
        </StoryCallout>
        <StoryList
          items={[
            {
              title: "Observez son comportement",
              description: "Comment parle-t-il de sa mère, de ses sœurs ? Comment réagit-il à la colère ou à un refus ? Le caractère se voit dans les détails.",
            },
            {
              title: "Vous avez le droit de le voir",
              description: "Le Prophète (ﷺ) a conseillé au prétendant de regarder sa future épouse, « cela est plus propice à faire durer l'entente entre vous » (At-Tirmidhî). Ce droit est réciproque, dans un cadre respectueux et en présence d'un proche.",
            },
            {
              title: "Posez les vraies questions",
              description: "Pratique religieuse, projet de vie, lieu de résidence, enfants, études, travail, gestion de l'argent : mieux vaut en parler avant qu'après.",
            },
            {
              title: "Faites la prière de consultation",
              description: "L'Istikhâra : demandez à Allah de faciliter ce qui est bien pour vous et d'éloigner ce qui ne l'est pas, puis consultez des proches de confiance.",
            },
          ]}
        />
      </StoryScene>

      {/* 3 — Consentement */}
      <StoryScene scene={3} title="Votre consentement est une condition">
        <StoryCallout variant="quote" attribution="Rapporté par Al-Bukhârî et Muslim">
          « La femme déjà mariée ne peut être mariée sans qu&apos;on la
          consulte, et la vierge ne peut être mariée sans qu&apos;on lui demande
          son accord. »
        </StoryCallout>
        <p>
          Les Compagnons demandèrent comment se manifeste l&apos;accord
          d&apos;une jeune fille timide. Le Prophète (ﷺ) répondit : « Par son
          silence » (Al-Bukhârî). Mais un silence obtenu par la peur ou la
          pression n&apos;est pas un accord.
        </p>
        <StoryCallout variant="warn" title="Le mariage forcé">
          Khansâ&apos; bint Khidhâm fut mariée par son père contre son gré : le
          Prophète (ﷺ) annula ce mariage (rapporté par Al-Bukhârî). Une autre
          jeune femme dans la même situation reçut le choix de rester ou de
          partir (rapporté par Abû Dâwûd). Forcer une femme à se marier
          n&apos;a rien d&apos;islamique.
        </StoryCallout>
      </StoryScene>

      {/* 4 — Piliers */}
      <StoryScene scene={4} title="Les piliers du contrat (Nikâh)">
        <p>
          Le mariage islamique est un contrat. Pour être valide, il réunit
          plusieurs éléments :
        </p>
        <StoryList
          numbered
          items={[
            {
              title: "Le consentement des deux époux",
              description: "Une demande et une acceptation claires, sans contrainte.",
            },
            {
              title: "Le tuteur (Walî)",
              description: "En général le père, sinon un proche parent masculin. Il représente et protège la femme dans le contrat.",
            },
            {
              title: "Deux témoins",
              description: "Le mariage se fait au grand jour, jamais en secret.",
            },
            ]}
        />
        <StoryCallout variant="note" title="Et le mahr ?">
          Le mahr est obligatoire, mais pour la majorité des savants ce
          n&apos;est pas une condition de validité : si son montant n&apos;a
          pas été fixé, le mariage reste valide et l&apos;épouse a droit à un
          mahr équivalent à celui des femmes de sa condition (Al-Baqara,
          2:236).
        </StoryCallout>
        <StoryCallout variant="note" title="Le rôle du tuteur selon les écoles">
          Pour la majorité des savants (malikites, chafiites, hanbalites), la
          présence du walî est une condition de validité : « Pas de mariage
          sans tuteur » (Abû Dâwûd, At-Tirmidhî). L&apos;école hanafite permet à
          la femme majeure de conclure elle-même son mariage. Dans tous les
          cas, le walî est là pour vous protéger, pas pour décider à votre
          place.
        </StoryCallout>
        <StoryCallout variant="tip" title="Si votre tuteur refuse sans raison">
          Si le walî s&apos;oppose à un prétendant pieux et convenable sans
          motif valable, les savants considèrent qu&apos;il abuse de son rôle :
          la tutelle peut alors passer à un autre proche ou à une autorité
          religieuse (imam, juge).
        </StoryCallout>
      </StoryScene>

      {/* 5 — Mahr */}
      <StoryScene scene={5} title="Le Mahr : un don qui vous appartient">
        <StoryCallout variant="quote" attribution="Sourate An-Nisâ', 4:4">
          « Et donnez aux épouses leur mahr, de bonne grâce. »
        </StoryCallout>
        <StoryList
          items={[
            {
              title: "C'est votre bien, à vous seule",
              description: "Il est versé à l'épouse, pas à sa famille. Ni le père ni le mari n'ont de droit dessus.",
            },
            {
              title: "Un montant fixé avec votre accord",
              description: "Il se fixe d'un commun accord, et vous êtes libre de refuser une proposition. Somme d'argent, bijou, bien, ou même un savoir : un homme épousa une femme contre l'enseignement de sourates du Coran (Al-Bukhârî).",
            },
            {
              title: "La facilité est encouragée",
              description: "« Cherche, ne serait-ce qu'un anneau de fer » (Al-Bukhârî et Muslim). Un mahr excessif peut empêcher des mariages ; un mahr symbolique reste un droit.",
            },
            {
              title: "Immédiat ou différé",
              description: "Il peut être remis le jour du mariage, ou en partie plus tard. La partie différée reste une dette du mari envers vous.",
            },
            {
              title: "Il ne peut pas être repris",
              description: "« Ne reprenez rien de ce que vous leur avez donné » (An-Nisâ', 4:20), sauf ce que vous cédez librement.",
            },
          ]}
        />
        <StoryCallout variant="tip" title="Conseil pratique">
          Faites écrire le montant du mahr, ce qui a été versé et ce qui reste
          dû, avec la signature des témoins. En cas de séparation avant la
          consommation du mariage, la moitié du mahr fixé reste due (Al-Baqara,
          2:237).
        </StoryCallout>
      </StoryScene>

      {/* 6 — Conditions */}
      <StoryScene scene={6} title="Vous pouvez poser vos conditions">
        <p>
          Beaucoup de sœurs l&apos;ignorent : la future épouse peut inscrire
          des conditions dans le contrat, tant qu&apos;elles ne rendent pas
          licite ce qu&apos;Allah a interdit.
        </p>
        <StoryCallout variant="quote" attribution="Rapporté par Al-Bukhârî et Muslim">
          « Les conditions les plus dignes d&apos;être respectées sont celles
          par lesquelles vous avez rendu licites les rapports conjugaux. »
        </StoryCallout>
        <StoryList
          items={[
            {
              title: "Poursuivre vos études",
              description: "Terminer un diplôme, une formation religieuse ou profane.",
            },
            {
              title: "Travailler",
              description: "Garder votre emploi ou votre activité.",
            },
            {
              title: "Votre logement",
              description: "Un logement indépendant, ou ne pas quitter votre ville.",
            },
          ]}
        />
        <StoryCallout variant="note" title="Selon les écoles">
          L&apos;école hanbalite est celle qui donne le plus de force à ces
          conditions : si le mari ne les respecte pas, l&apos;épouse peut
          demander l&apos;annulation du mariage. Les autres écoles sont plus
          restrictives. Faites-vous conseiller avant le contrat.
        </StoryCallout>
      </StoryScene>

      {/* 7 — Droits */}
      <StoryScene scene={7} title="Vos droits d'épouse">
        <StoryCallout variant="quote" attribution="Sourate Al-Baqara, 2:228">
          « Elles ont des droits équivalents à leurs obligations, conformément
          à la bienséance. Mais les hommes ont une prédominance sur elles. »
        </StoryCallout>
        <p>
          Les savants expliquent cette prédominance (<em>daraja</em>) par la
          responsabilité de diriger et d&apos;entretenir le foyer : une charge
          avant d&apos;être un privilège.
        </p>
        <StoryList
          items={[
            {
              title: "L'entretien (Nafaqa)",
              description: "Nourriture, logement, vêtements et soins sont à la charge du mari, selon ses moyens, même si vous êtes plus riche que lui.",
            },
            {
              title: "Votre argent reste le vôtre",
              description: "Votre salaire, votre héritage et vos biens vous appartiennent. Si vous participez aux dépenses, c'est une aumône de votre part, pas une obligation.",
            },
            {
              title: "Le bon comportement",
              description: "« Et comportez-vous convenablement envers elles » (An-Nisâ', 4:19) : respect, douceur, paroles bienveillantes.",
            },
            {
              title: "L'intimité et l'affection",
              description: "Le mari doit veiller à votre bien-être, y compris dans l'intimité. Ce droit est réciproque.",
            },
            {
              title: "Apprendre votre religion",
              description: "Le mari doit vous permettre d'apprendre ce qui vous est nécessaire, ou vous l'enseigner.",
            },
          ]}
        />
        <StoryCallout variant="note" title="Si l'entretien n'est pas assuré">
          Hind bint &apos;Utba se plaignit que son mari, Abû Sufyân, ne lui
          donnait pas assez. Le Prophète (ﷺ) lui dit : « Prends ce qui te
          suffit, à toi et à ton enfant, de manière convenable » (Al-Bukhârî).
        </StoryCallout>
      </StoryScene>

      {/* 8 — Devoirs */}
      <StoryScene scene={8} title="Une responsabilité partagée">
        <p>
          Le mariage repose sur l&apos;équilibre : le mari a la responsabilité
          de diriger et d&apos;entretenir le foyer, l&apos;épouse celle de le
          préserver avec lui. Chacun répondra devant Allah de ce qui lui a été
          confié.
        </p>
        <StoryCallout variant="quote" attribution="Rapporté par Al-Bukhârî et Muslim">
          « Chacun de vous est un berger et chacun est responsable de son
          troupeau […] La femme est bergère dans la maison de son mari et elle
          est responsable de son troupeau. »
        </StoryCallout>
        <StoryCallout variant="warn" title="Une limite claire">
          L&apos;obéissance au mari se fait dans le convenable. « Pas
          d&apos;obéissance à une créature dans la désobéissance au Créateur » (rapporté
          par Ahmad).
          Personne ne peut vous ordonner un péché, ni vous empêcher
          d&apos;accomplir une obligation.
        </StoryCallout>
      </StoryScene>

      {/* 9 — Le modèle */}
      <StoryScene scene={9} title="Le Prophète (ﷺ), un époux modèle">
        <StoryCallout variant="quote" attribution="Rapporté par At-Tirmidhî">
          « Le meilleur d&apos;entre vous est le meilleur envers sa famille, et
          je suis le meilleur d&apos;entre vous envers ma famille. »
        </StoryCallout>
        <StoryList
          items={[
            {
              title: "Il aidait à la maison",
              description: "Interrogée sur ce qu'il faisait chez lui, Aïcha répondit : « Il était au service de sa famille » (Al-Bukhârî). Elle précisa aussi qu'il recousait ses vêtements et réparait ses sandales (Ahmad).",
            },
            {
              title: "Il jouait avec son épouse",
              description: "Il fit la course avec Aïcha, qui gagna une première fois, puis lui une autre fois : « Celle-ci compense celle-là » (Abû Dâwûd).",
            },
            {
              title: "Il exprimait son amour",
              description: "Interrogé sur la personne qu'il aimait le plus, il répondit sans détour : « Aïcha » (Al-Bukhârî et Muslim).",
            },
            {
              title: "Il n'a jamais frappé une femme",
              description: "« Le Messager d'Allah (ﷺ) n'a jamais frappé de sa main ni une femme, ni un serviteur » (Muslim).",
            },
          ]}
        />
      </StoryScene>

      {/* 10 — Violences */}
      <StoryScene scene={10} title="La violence n'a pas sa place">
        <p>
          Insultes, humiliations, menaces, coups, contrôle de votre argent ou
          isolement de vos proches : ce n&apos;est ni de l&apos;amour, ni de la
          religion. L&apos;Islam interdit de nuire : « Pas de tort, ni de
          préjudice réciproque » (Ibn Mâjah).
        </p>
        <StoryCallout variant="warn" title="Si vous êtes en danger">
          Mettez-vous à l&apos;abri et demandez de l&apos;aide. En France,
          appelez le 17 en cas d&apos;urgence, ou le 3919 (Violences Femmes
          Info, gratuit et anonyme). Protéger votre vie et votre dignité est
          aussi un devoir religieux.
        </StoryCallout>
      </StoryScene>

      {/* 11 — Séparation */}
      <StoryScene scene={11} title="Quand l'union devient difficile">
        <p>
          Avant la séparation, le Coran invite à la réconciliation, avec
          l&apos;aide de sages des deux familles :
        </p>
        <StoryCallout variant="quote" attribution="Sourate An-Nisâ', 4:35">
          « Si vous craignez le désaccord entre les deux, envoyez un arbitre
          de sa famille à lui et un arbitre de sa famille à elle. S&apos;ils
          veulent la réconciliation, Allah rétablira l&apos;entente entre
          eux. »
        </StoryCallout>
        <p>
          Mais l&apos;Islam ne vous enferme pas dans un mariage malheureux.
          Plusieurs voies existent :
        </p>
        <StoryList
          items={[
            {
              title: "Le Khul'",
              description: "La femme demande la séparation, en rendant en général son mahr. L'épouse de Thâbit ibn Qays l'obtint du Prophète (ﷺ) en rendant le jardin reçu en mahr, sans reprocher de faute à son mari (Al-Bukhârî).",
            },
            {
              title: "La séparation judiciaire",
              description: "En cas de préjudice (violence, abandon, absence d'entretien), une autorité religieuse peut prononcer la dissolution du mariage.",
            },
            {
              title: "Le divorce (Talâq) par le mari",
              description: "Il doit se faire avec bienfaisance : « Soit les garder de façon convenable, soit s'en séparer de façon convenable » (Al-Baqara, 2:229).",
            },
          ]}
        />
        <StoryCallout variant="note" title="Après la séparation">
          Une période d&apos;attente (&apos;Idda) est observée, pendant
          laquelle la femme garde des droits (logement, entretien selon les
          cas). Les détails varient selon les écoles : consultez un imam ou un
          savant pour votre situation.
        </StoryCallout>
      </StoryScene>

      {/* 12 — France */}
      <StoryScene scene={12} title="Le mariage civil vous protège">
        <p>
          En France, la loi impose que le mariage civil soit célébré avant
          toute cérémonie religieuse. Un nikâh sans mariage civil n&apos;a
          aucune valeur légale : en cas de séparation ou de décès, vous et vos
          enfants pourriez n&apos;avoir aucun droit reconnu (logement,
          pension, héritage).
        </p>
        <StoryCallout variant="tip" title="Avant le nikâh">
          Faites d&apos;abord le mariage civil, puis le nikâh avec votre walî,
          deux témoins et le mahr fixé par écrit. Méfiez-vous des mariages
          « en secret » ou sans témoins : ils ne vous protègent pas.
        </StoryCallout>
      </StoryScene>

      {/* 13 — Invocation */}
      <StoryScene scene={13} title="L'invocation pour les mariés">
        <p>Lorsqu&apos;un Compagnon se mariait, le Prophète (ﷺ) lui disait :</p>
        <div className="rounded-2xl border border-brand-gold-400/20 bg-brand-panel/40 p-5 text-center">
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-2xl leading-loose text-brand-pearl"
          >
            بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <p className="mt-3 text-sm italic text-brand-soft">
            Bâraka Llâhu laka, wa bâraka &apos;alayka, wa jama&apos;a baynakumâ
            fî khayr.
          </p>
          <p className="mt-2 text-sm text-brand-mist">
            « Qu&apos;Allah te bénisse, qu&apos;Il répande Sa bénédiction sur
            toi et qu&apos;Il vous réunisse dans le bien. »
          </p>
          <p className="mt-2 text-xs text-brand-steel-400">
            Rapporté par Abû Dâwûd et At-Tirmidhî
          </p>
        </div>
      </StoryScene>
    </StoryPage>
  );
}
