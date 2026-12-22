export const generateRandomId = () => Math.floor(Math.random() * 900000000) + 100000000;

/**
 *
 * @param element Classname or id of the targeted element: .customModal, #card, div ...
 */
export const scrollToTop = (element?: string) => {
  const target = element && document.querySelector(element);
  return element ? target && target.scrollIntoView() : window.scrollTo({ top: 0 });
};

export enum TypeFiche {
  solution = "solution",
  diagnostic = "diagnostic",
}

export enum TypeUpdate {
  add = "add",
  delete = "delete",
}

export type IconColorsType = {
  highlightClass: string;
  fadedClass: string;
};

export const ICON_COLOR_FICHE_SOLUTION: IconColorsType = {
  highlightClass: "text-dsfr-border-default-blue-cumulus",
  fadedClass: "text-pfmv-light-grey",
};

export const ICON_COLOR_FICHE_DIAGNOSTIC: IconColorsType = {
  highlightClass: "text-picto-highlight-diagnostic",
  fadedClass: "text-pfmv-light-grey",
};

export const formatNumberWithSpaces = (num?: number | string | null): string =>
  num ? num.toLocaleString("fr-FR") : "0";

export const extractNameInitiales = (name: string) => {
  const match = name.match(/^[^\s-]+|\S+$/g);
  return match ? match.map((word) => word[0].toUpperCase()).join("") : "";
};

export const isBoolean = (param: any): boolean => {
  return typeof param == "boolean";
};

export const constructPluralString = (nb: number, singular: string, plural: string, showNumber: boolean = true) =>
  `${showNumber ? nb : ""} ${nb < 2 ? singular : plural}`;

export const stripHtmlTags = (html: string) => html.replace(/<\/?[^>]+(>|$)/g, "");
