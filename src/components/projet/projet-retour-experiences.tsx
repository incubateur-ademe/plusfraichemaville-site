import RetourExperienceCard from "@/src/components/retourExperience/retour-experience-card";
import { getRetoursExperiences } from "@/src/lib/strapi/queries/retoursExperienceQueries";
import { getFullUrl, PFMV_ROUTES } from "@/src/helpers/routes";
import { RetourExperienceFilters } from "@/src/components/retourExperience/filters/retour-experience-filters";
import {
  filterRetoursExperiences,
  RetourExperienceSearchParams,
} from "@/src/components/retourExperience/filters/retour-experience-filters-helpers";
import clsx from "clsx";

export default async function RetoursExperiences({
  searchParams,
  className,
}: {
  searchParams: RetourExperienceSearchParams;
  className?: string;
}) {
  const allRetoursExperiences = await getRetoursExperiences();
  const filteredRetoursExperiences = filterRetoursExperiences(allRetoursExperiences, searchParams);

  return (
    <div className={clsx(className)}>
      <link rel="canonical" href={getFullUrl(PFMV_ROUTES.RETOURS_EXPERIENCE_PROJET)} />
      <RetourExperienceFilters />
      {filteredRetoursExperiences.length === 0 ? (
        <div className="text-xl font-bold">{"Aucun retour d'expérience ne correspond à vos critères."}</div>
      ) : (
        <ul className="flex grow list-none flex-wrap justify-center gap-6 p-0 !pl-0 md:justify-normal">
          {filteredRetoursExperiences.map((retourExperience) => (
            <li key={retourExperience.documentId}>
              <RetourExperienceCard retourExperience={retourExperience} titleHeadingLevel="h2" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
