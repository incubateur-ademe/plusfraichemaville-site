import Automizer, { ModifyImageHelper, ShapeModificationCallback } from "pptx-automizer";
import path from "path";
import fs from "fs/promises";
import sharp from "sharp";
import { AddTemplateSlide, PptxSlideInfo } from "./types";
import {
  getCobeneficeTextTag,
  getPictoCobeneficeElementName,
  MAX_COBENEFICE_SLOTS,
  PptxSlideElement,
  PptxTemplateTag,
} from "../types";
import { stripSvgBlipExtension } from "../helpers";
import { FicheSolution } from "@/src/lib/strapi/types/api/fiche-solution";
import { CobeneficeIcone } from "@/src/lib/strapi/types/api/cobenefice";
import { getPorteeBaisseTemperatureLabelFromCode } from "@/src/helpers/porteeBaisseTemperatureFicheSolution";
import { getLabelCoutFourniture } from "@/src/helpers/cout/cout-fiche-solution";

const getLabelDelaiTravaux = (ficheSolution: FicheSolution) =>
  ficheSolution.delai_travaux_minimum != null && ficheSolution.delai_travaux_maximum != null
    ? `de ${ficheSolution.delai_travaux_minimum} à ${ficheSolution.delai_travaux_maximum} mois`
    : "";

const COBENEFICE_BLANK_ICON = "cobenefice-blank";

const getCobeneficeIconPngFilename = (icone?: CobeneficeIcone | null) => `${icone ?? COBENEFICE_BLANK_ICON}.png`;

const getCobeneficeIconPngBuffer = async (icone?: CobeneficeIcone | null) => {
  const svgPath = path.join(process.cwd(), "public", "images", "cobenefices", `${icone ?? COBENEFICE_BLANK_ICON}.svg`);
  const svgBuffer = await fs.readFile(svgPath);
  return sharp(svgBuffer, { density: 300 }).png().toBuffer();
};

export const loadCobeneficeIcons = async (pres: Automizer, fichesSolutions: FicheSolution[]) => {
  const iconesToLoad = new Set<CobeneficeIcone | null>();
  fichesSolutions.forEach((ficheSolution) => {
    (ficheSolution.cobenefices ?? []).slice(0, MAX_COBENEFICE_SLOTS).forEach((cobenefice) => {
      iconesToLoad.add(cobenefice.icone);
    });
  });
  for (const icone of Array.from(iconesToLoad)) {
    const pngBuffer = await getCobeneficeIconPngBuffer(icone);
    pres.loadMediaBuffer(getCobeneficeIconPngFilename(icone), pngBuffer);
  }
};

/**
 * Slide 3: one fiche solution's detail. This is a blueprint slide, duplicated once per
 * selected fiche solution (unlike the other slides, added only once).
 *
 * Call `loadCobeneficeIcons` once for every selected fiche solution before calling this
 * per fiche solution (see generate-synthese-projet-pptx.ts).
 */
export const addFicheSolutionDetailSlide = ({
  addTemplateSlide,
  slideInfo,
  ficheSolution,
  index,
}: {
  addTemplateSlide: AddTemplateSlide;
  slideInfo: PptxSlideInfo;
  ficheSolution: FicheSolution;
  index: number;
}) => {
  const hasBaisseTemperature = Boolean(ficheSolution.baisse_temperature);
  const cobeneficeTextReplacements = Array.from({ length: MAX_COBENEFICE_SLOTS }, (_, slotIndex) => ({
    replace: getCobeneficeTextTag(slotIndex),
    by: { text: ficheSolution.cobenefices?.[slotIndex]?.description ?? "" },
  }));
  const unusedCobeneficeSlotNames = Array.from({ length: MAX_COBENEFICE_SLOTS }, (_, slotIndex) => slotIndex)
    .filter((slotIndex) => !ficheSolution.cobenefices?.[slotIndex])
    .map(getPictoCobeneficeElementName);

  addTemplateSlide(
    slideInfo,
    [
      { replace: PptxTemplateTag.NUMERO_FICHE_SOLUTION, by: { text: `${index + 1}` } },
      { replace: PptxTemplateTag.TITRE_FICHE_SOLUTION, by: { text: ficheSolution.titre ?? "" } },
      {
        replace: PptxTemplateTag.DESCRIPTION_COURTE_FICHE_SOLUTION,
        by: { text: ficheSolution.description_courte ?? "" },
      },
      {
        replace: PptxTemplateTag.PORTEE_BAISSE_TEMPERATURE_FICHE_SOLUTION,
        by: {
          text: hasBaisseTemperature
            ? getPorteeBaisseTemperatureLabelFromCode(ficheSolution.portee_baisse_temperature)
            : (ficheSolution.libelle_avantage_solution ?? ""),
        },
      },
      {
        replace: PptxTemplateTag.BAISSE_TEMPERATURE_FICHE_SOLUTION,
        by: { text: hasBaisseTemperature ? `-${ficheSolution.baisse_temperature?.toLocaleString("fr")}°C` : "" },
      },
      { replace: PptxTemplateTag.COUT_FICHE_SOLUTION, by: { text: getLabelCoutFourniture(ficheSolution) } },
      { replace: PptxTemplateTag.DELAI_FICHE_SOLUTION, by: { text: getLabelDelaiTravaux(ficheSolution) } },
      ...cobeneficeTextReplacements,
    ],
    (slide) => {
      // The cobenefice pictos are a fixed number of named slots on the template slide:
      // point each used one to the matching cobenefice's icon (unused ones are removed below).
      for (let slotIndex = 0; slotIndex < MAX_COBENEFICE_SLOTS; slotIndex++) {
        const cobenefice = ficheSolution.cobenefices?.[slotIndex];
        if (cobenefice) {
          slide.modifyElement({ name: getPictoCobeneficeElementName(slotIndex) }, [
            ModifyImageHelper.setRelationTarget(
              getCobeneficeIconPngFilename(cobenefice.icone),
            ) as ShapeModificationCallback,
            stripSvgBlipExtension,
          ]);
        }
      }
    },
    [
      // The picto is only shown as a fallback when there is no baisse_temperature value to display.
      ...(hasBaisseTemperature ? [PptxSlideElement.PICTO_THERMOMETRE_BAISSE_TEMPERATURE] : []),
      ...unusedCobeneficeSlotNames,
    ],
  );
};
