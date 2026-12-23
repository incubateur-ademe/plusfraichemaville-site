import type { Enum_Fichesolution_Type_Solution } from "@/src/generated/strapi/graphql";
import { ReactNode } from "react";
import Tag from "@codegouvfr/react-dsfr/Tag";

export type TypeFicheSolutionExample = { slug: string; title: string };

export type TypeFicheSolution = {
  code: Enum_Fichesolution_Type_Solution;
  label: string;
  bannerClass: string;
  colorClass: string;
  titleExplanation: string;
  explanation: string;
  cardImage: string;
  icon: (_?: string) => ReactNode;
  coloredIcon: (_?: string) => ReactNode;
  tag: ReactNode;
  exampleCards: TypeFicheSolutionExample[];
  textButton: string;
  searchKeywords?: string;
};

export const TYPE_SOLUTION_VERTE: TypeFicheSolution = {
  code: "verte",
  label: "Solution verte",
  bannerClass: " greenSolutionBanner ",
  colorClass: " typeSolutionGreenIcon ",
  titleExplanation: "Les solutions vertes",
  explanation:
    "Une solution verte est une solution de végétalisation qui fonctionne grâce " +
    "à l’action conjointe de l’évapotranspiration et de l’ombrage.",
  cardImage: "/images/homepage/solution-verte.jpg",
  icon: (extraClasses?) => <i className={`fr-icon-leaf-fill ${extraClasses}`} aria-hidden="true" />,
  coloredIcon: (extraClasses?) => (
    <i className={`fr-icon-leaf-fill typeSolutionGreenIcon ${extraClasses}`} aria-hidden="true" />
  ),
  exampleCards: [
    { title: "Planter un  arbre", slug: "planter-un-arbre" },
    { title: "Toiture végétalisée", slug: "toiture-vegetalisee" },
    { title: "Façade végétalisée", slug: "facade-vegetalisee" },
  ],
  textButton: "Voir les solutions vertes",
  searchKeywords: "végétalisation renaturation",
  tag: (
    <Tag
      small
      iconId="fr-icon-leaf-fill"
      className="bg-dsfr-background-alt-green-emeraude text-dsfr-text-title-grey before:text-dsfr-leaf-green-solution"
    >
      Solution verte
    </Tag>
  ),
};

export const TYPE_SOLUTION_BLEUE: TypeFicheSolution = {
  code: "bleue",
  label: "Solution bleue",
  bannerClass: " blueSolutionBanner ",
  colorClass: " typeSolutionBlueIcon ",
  titleExplanation: "Les solutions bleues",
  explanation:
    "Une solution bleue est liée à la présence et à la gestion de l'eau " +
    "en ville qui amplifie l'effet de rafraîchissement des espaces végétalisés.",
  cardImage: "/images/homepage/solution-bleue.jpg",
  icon: (extraClasses?) => <i className={`ri-drop-fill ${extraClasses}`} aria-hidden="true" />,
  coloredIcon: (extraClasses?) => (
    <i className={`ri-drop-fill typeSolutionBlueIcon ${extraClasses}`} aria-hidden="true" />
  ),
  exampleCards: [
    { title: "Désimperméabilisation", slug: "desimpermabilisation" },
    { title: "Fontaines et réseaux de fontainerie", slug: "fontaines-reseau-fontainerie" },
    { title: "Jeux d'eau", slug: "jeux-eau" },
  ],
  textButton: "Voir les solutions bleues",
  tag: (
    <Tag
      small
      iconId="fr-icon-leaf-fill"
      className="bg-dsfr-background-alt-blue-cumulus text-dsfr-text-title-grey before:text-dsfr-background-flat-info"
    >
      Solution bleue
    </Tag>
  ),
};

export const TYPE_SOLUTION_GRISE: TypeFicheSolution = {
  code: "grise",
  label: "Solution grise",
  bannerClass: " graySolutionBanner ",
  colorClass: " typeSolutionGrayIcon ",
  titleExplanation: "Les solutions grises",
  explanation:
    "Une solution grise agit sur lesmatériaux utilisés dans " +
    "la construction de la voirie, des bâtiments et sur les morphologies urbaines.",
  cardImage: "/images/homepage/solution-grise.jpg",
  icon: (extraClasses?) => <i className={`ri-home-fill ${extraClasses}`} aria-hidden="true" />,
  coloredIcon: (extraClasses?) => (
    <i className={`ri-home-fill typeSolutionGrayIcon ${extraClasses}`} aria-hidden="true" />
  ),
  exampleCards: [
    { title: "Revêtement à albédo élevé", slug: "revetement-albedo-eleve" },
    { title: "Revêtement drainant / perméable", slug: "revetement-drainant" },
    { title: "Structure d'ombrage", slug: "structure-ombrage" },
  ],
  textButton: "Voir les solutions grises",
  tag: (
    <Tag
      small
      iconId="fr-icon-leaf-fill"
      className="bg-dsfr-background-alt-grey text-dsfr-text-title-grey before:text-dsfr-border-contrast-grey"
    >
      Solution grise
    </Tag>
  ),
};

export const TYPE_SOLUTION_DOUCE: TypeFicheSolution = {
  code: "douce",
  label: "Solution douce",
  bannerClass: " softSolutionBanner ",
  colorClass: " typeSolutionSoftIcon ",
  titleExplanation: "Les solutions douces",
  explanation:
    "Une solution douce désigne l’accompagnement des changements de comportement, " +
    "d’usages et de pratiques face aux fortes chaleurs.",
  cardImage: "/images/homepage/solution-douce.jpg",
  icon: (extraClasses?) => <i className={`ri-user-voice-fill ${extraClasses}`} aria-hidden="true" />,
  coloredIcon: (extraClasses?) => (
    <i className={`ri-user-voice-fill typeSolutionSoftIcon ${extraClasses}`} aria-hidden="true" />
  ),
  exampleCards: [
    { title: "Comportements individuels face à la chaleur", slug: "comportements-individuels" },
    { title: "Comportements collectifs face à la chaleur", slug: "comportements-collectifs" },
  ],
  textButton: "Voir les solutions douces",
  tag: (
    <Tag
      small
      iconId="fr-icon-leaf-fill"
      className="bg-dsfr-background-alt-brown-cafe-creme text-dsfr-text-title-grey
      before:text-dsfr-border-action-low-brown-cafe-creme"
    >
      Solution douce
    </Tag>
  ),
};

export const ALL_TYPES_SOLUTION: TypeFicheSolution[] = [
  TYPE_SOLUTION_VERTE,
  TYPE_SOLUTION_BLEUE,
  TYPE_SOLUTION_GRISE,
  TYPE_SOLUTION_DOUCE,
];

export const getTypeSolutionFromCode = (typeSolutionCode?: string | null) =>
  typeSolutionCode ? ALL_TYPES_SOLUTION.find((r) => r.code === typeSolutionCode) : null;
