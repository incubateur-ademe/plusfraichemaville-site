import { IconColorsType, TypeFiche } from "@/src/helpers/common";
import clsx from "clsx";
import { ReactNode } from "react";

type DelaiTravauxFiche = {
  delaiMax(_: TypeFiche): number;
  icons: (_: IconColorsType) => ReactNode;
};

const DELAI_TRAVAUX_FAST: DelaiTravauxFiche = {
  delaiMax: (typeFiche) => (typeFiche === TypeFiche.solution ? 3 : 2),
  icons: ({ highlightClass, fadedClass }) => (
    <>
      <span className={clsx("fr-icon-time-fill fr-icon--sm", highlightClass)} aria-hidden="true" />
      <span className={clsx("fr-icon-time-fill fr-icon--sm", fadedClass)} aria-hidden="true" />
      <span className={clsx("fr-icon-time-fill fr-icon--sm", fadedClass)} aria-hidden="true" />
    </>
  ),
};

const DELAI_TRAVAUX_AVERAGE: DelaiTravauxFiche = {
  delaiMax: (typeFiche) => (typeFiche === TypeFiche.solution ? 7 : 5),
  icons: ({ highlightClass, fadedClass }) => (
    <>
      <span className={clsx("fr-icon-time-fill fr-icon--sm", highlightClass)} aria-hidden="true" />
      <span className={clsx("fr-icon-time-fill fr-icon--sm", highlightClass)} aria-hidden="true" />
      <span className={clsx("fr-icon-time-fill fr-icon--sm", fadedClass)} aria-hidden="true" />
    </>
  ),
};

const DELAI_TRAVAUX_SLOW: DelaiTravauxFiche = {
  delaiMax: (_) => Number.MAX_SAFE_INTEGER,
  icons: ({ highlightClass }) => (
    <>
      <span className={clsx("fr-icon-time-fill fr-icon--sm", highlightClass)} aria-hidden="true" />
      <span className={clsx("fr-icon-time-fill fr-icon--sm", highlightClass)} aria-hidden="true" />
      <span className={clsx("fr-icon-time-fill fr-icon--sm", highlightClass)} aria-hidden="true" />
    </>
  ),
};

export const ALL_DELAIS_TRAVAUX_FICHE_SOLUTION: DelaiTravauxFiche[] = [
  DELAI_TRAVAUX_FAST,
  DELAI_TRAVAUX_AVERAGE,
  DELAI_TRAVAUX_SLOW,
];

export const getDelaiTravauxFiche = (typeFiche: TypeFiche, delaiMin?: number | null, delaiMax?: number | null) =>
  delaiMin == undefined || delaiMax == undefined
    ? null
    : ALL_DELAIS_TRAVAUX_FICHE_SOLUTION.find(
        (delaiTravaux) => delaiTravaux.delaiMax(typeFiche) >= (delaiMax + delaiMin) / 2,
      ) || DELAI_TRAVAUX_SLOW;
