import { isEmpty } from "@/src/helpers/listUtils";
import { PFMV_ROUTES } from "@/src/helpers/routes";
import { getTypeSolutionFromCode } from "@/src/helpers/type-fiche-solution";
import { FicheSolutionCardData } from "@/src/lib/strapi/types/api/fiche-solution";
import Tag from "@codegouvfr/react-dsfr/Tag";
import LinkWithoutPrefetch from "@/src/components/common/link-without-prefetch";
import { useImmutableSwrWithFetcher } from "@/src/hooks/use-swr-with-fetcher";
import { makeFicheSolutionUrlApi } from "@/src/components/ficheSolution/helpers";
import { useProjetsStore } from "@/src/stores/projets/provider";

interface AideSolutionsFilterProps {
  selectedFsIds: string[];
  toggleFicheSolution: (ficheSolutionId: string) => void;
  allFicheSolutionIds: string[];
}

export const AideSolutionsFilter = ({
  selectedFsIds,
  toggleFicheSolution,
  allFicheSolutionIds,
}: AideSolutionsFilterProps) => {
  const { data: ficheSolutions } = useImmutableSwrWithFetcher<FicheSolutionCardData[]>(
    allFicheSolutionIds.length > 0 ? makeFicheSolutionUrlApi(allFicheSolutionIds) : "",
  );
  const currentProjetId = useProjetsStore((state) => state.currentProjetId);

  return !isEmpty(ficheSolutions) ? (
    <div className="flex gap-4">
      <span className="text-nowrap">Solutions :</span>

      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        {ficheSolutions?.map((fiche) => (
          <Tag
            key={fiche.documentId}
            pressed={selectedFsIds.includes(fiche.documentId)}
            nativeButtonProps={{
              onClick: () => toggleFicheSolution(fiche.documentId),
            }}
          >
            {getTypeSolutionFromCode(fiche.type_solution)?.icon("fr-icon--sm mr-1")} {fiche.titre}
          </Tag>
        ))}
      </div>
    </div>
  ) : (
    <div className="mb-6 flex items-center gap-4">
      <p className="text-dsfr-text-default-info m-0 text-base">
        Pour voir des aides plus pertinentes, sélectionnez des solutions dans votre projet
      </p>
      <LinkWithoutPrefetch
        href={PFMV_ROUTES.ESPACE_PROJET_FICHES_SOLUTIONS(currentProjetId || 0)}
        className="fr-btn fr-btn--secondary fr-btn--sm shrink-0"
      >
        Ajouter des solutions
      </LinkWithoutPrefetch>
    </div>
  );
};
