import { RetourExperience } from "@/src/lib/strapi/types/api/retour-experience";
import { FicheSolution } from "@/src/lib/strapi/types/api/fiche-solution";
import { StrapiImage } from "@/src/lib/strapi/types/common/strapi-image";

export const getCreditsImageForFicheSolution = (ficheSolution: FicheSolution | null) => {
  if (!ficheSolution) {
    return [];
  }
  const credits = new Set<string>();
  addImageCreditToSet(credits, ficheSolution.image_principale);
  ficheSolution.materiaux?.map((materiau) => addImageCreditToSet(credits, materiau.image));
  return Array.from(credits);
};

export const getCreditsImageForRetourExperience = (retourExperience: RetourExperience) => {
  const credits = new Set<string>();
  addImageCreditToSet(credits, retourExperience.image_principale);
  addImageCreditToSet(credits, retourExperience.situation_avant?.image);
  addImageCreditToSet(credits, retourExperience.situation_apres?.image);
  retourExperience.solution_retour_experiences?.map((solution) => addImageCreditToSet(credits, solution.image));
  return Array.from(credits);
};

const addImageCreditToSet = (creditsSet: Set<string>, image?: StrapiImage | null) => {
  const imageCredit = image?.caption;
  if (imageCredit) creditsSet.add(imageCredit);
};
