import { RetourExperienceSearchParams } from "@/src/components/retourExperience/filters/retour-experience-filters-helpers";
import RetoursExperiences from "@/src/components/projet/projet-retour-experiences";
import { BREADCRUMB_SOLUTION_RETOUR_EXPERIENCE_LISTE } from "@/src/components/espace-projet/banner/breadcrumb-list/espace-projet-breadcurmb-solution";
import BannerProjetBreadcrumb from "@/src/components/espace-projet/banner/banner-projet-breadcrumb";

export default async function RetoursExperiencesPage(props: { searchParams: Promise<RetourExperienceSearchParams> }) {
  const searchParams = await props.searchParams;
  return (
    <>
      <BannerProjetBreadcrumb step={BREADCRUMB_SOLUTION_RETOUR_EXPERIENCE_LISTE} />
      <RetoursExperiences searchParams={searchParams} className="fr-container" />
    </>
  );
}
