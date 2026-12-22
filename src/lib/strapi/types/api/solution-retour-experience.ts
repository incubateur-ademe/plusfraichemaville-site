// Type dérivé de la requête des retours d'expérience complets
// (voir `src/lib/strapi/queries/retoursExperienceQueries.ts`).
import type { RetourExperience } from "./retour-experience";

export type SolutionRetourExperience = RetourExperience["solution_retour_experiences"][number];
