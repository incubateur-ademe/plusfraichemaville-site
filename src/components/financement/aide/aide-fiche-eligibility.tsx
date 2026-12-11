import useSWRImmutable from "swr/immutable";
import CmsRichText from "@/src/components/common/CmsRichText";
import { GET_AIDES_TERRITOIRES_BY_AIDE_TERRITOIRE_ID_URL } from "@/src/helpers/routes";
import { AidesTerritoiresAide } from "@/src/components/financement/types";

type AideFicheEligibilityProps = {
  aideTerritoireId: number;
  fallbackEligibility: string;
};

const fetchAide = async (url: string): Promise<AidesTerritoiresAide> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error ${response.status} while fetching aide`);
  }
  return response.json();
};

export const AideFicheEligibility = ({ aideTerritoireId, fallbackEligibility }: AideFicheEligibilityProps) => {
  const { data, error, isLoading } = useSWRImmutable<AidesTerritoiresAide>(
    GET_AIDES_TERRITOIRES_BY_AIDE_TERRITOIRE_ID_URL(aideTerritoireId),
    fetchAide,
    { shouldRetryOnError: false },
  );

  const eligibility = (!error && data?.eligibility) || fallbackEligibility;

  return (
    <hgroup className="mb-8">
      <h2 className="mb-2 text-xl text-dsfr-background-flat-info">{"Critères d'éligibilité"}</h2>
      {isLoading ? (
        <div className="animate-pulse" aria-busy="true" aria-label="Chargement des critères d'éligibilité">
          <div className="mb-2 h-4 w-full rounded-sm bg-dsfr-contrast-grey" />
          <div className="mb-2 h-4 w-full rounded-sm bg-dsfr-contrast-grey" />
          <div className="mb-2 h-4 w-11/12 rounded-sm bg-dsfr-contrast-grey" />
          <div className="h-4 w-2/3 rounded-sm bg-dsfr-contrast-grey" />
        </div>
      ) : (
        <CmsRichText label={eligibility} />
      )}
    </hgroup>
  );
};
