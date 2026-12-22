import type { Enum_Fichesolution_Type_Solution } from "@/src/generated/strapi/graphql";
import { getAllFichesSolutionsWithCobenefices } from "@/src/lib/strapi/queries/fichesSolutionsQueries";
import FicheSolutionCard from "@/src/components/ficheSolution/fiche-solution-card";

const TYPE_SOLUTION_ORDER: Enum_Fichesolution_Type_Solution[] = ["verte", "bleue", "douce", "grise"];

export async function FichesSolutionsSante() {
  const fichesSolutions = await getAllFichesSolutionsWithCobenefices();
  const filteredFichesSolution = fichesSolutions
    .filter((fs) => fs.cobenefices?.find((cb) => cb.icone === "ameliorer_bien_etre_sante"))
    .sort((a, b) => {
      const indexA = TYPE_SOLUTION_ORDER.indexOf(a.type_solution as Enum_Fichesolution_Type_Solution);
      const indexB = TYPE_SOLUTION_ORDER.indexOf(b.type_solution as Enum_Fichesolution_Type_Solution);
      return (indexA === -1 ? Infinity : indexA) - (indexB === -1 ? Infinity : indexB);
    });

  return (
    <ul className="m-0 mt-6 flex gap-6 overflow-x-auto pb-4 pl-0">
      {filteredFichesSolution.map((ficheSolution) => (
        <li key={ficheSolution.documentId} className="flex shrink-0 list-none">
          <FicheSolutionCard ficheSolution={ficheSolution} titleHeadingLevel="h3" />
        </li>
      ))}
    </ul>
  );
}
