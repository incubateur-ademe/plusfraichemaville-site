import type { Enum_Fichesolution_Type_Solution } from "@/src/generated/strapi/graphql";
import { EspaceProjetTabsId } from "@/src/components/liste-projets";

export const TYPE_SOLUTION_FILTER_NAME = "typeSolutionFilter";

export const PFMV_ROUTES = {
  STATISTIQUES: "/stats",
  BUDGET: "/budget",
  ACCESSIBILITE: "/accessibilite",
  MENTIONS_LEGALES: "/mentions-legales",
  POLITIQUE_CONFIDENTIALITE: "/politique-de-confidentialite",
  PLAN_DU_SITE: "/plan-du-site",
  FICHES_SOLUTIONS: "/fiche-solution",
  FICHE_SOLUTION: (slug: string) => `/fiche-solution/${slug}`,
  MES_FICHES_SOLUTIONS: "/mon-projet/favoris",
  RETOURS_EXPERIENCE_PROJET: "/retour-experience/projet",
  RETOUR_EXPERIENCE_DIAGNOSTIC: (slug: string) => `/retour-experience/diagnostic/${slug}`,
  RETOURS_EXPERIENCE_DIAGNOSTIC: "/retour-experience/diagnostic",
  SURCHAUFFE_URBAINE_INTRODUCTION: "/surchauffe-urbaine",
  SURCHAUFFE_URBAINE_COMPRENDRE: "/surchauffe-urbaine/notions-cles",
  SURCHAUFFE_URBAINE_TIMING: "/surchauffe-urbaine/quand-faire-un-diagnostic",
  SURCHAUFFE_URBAINE_TERRITOIRE: "/surchauffe-urbaine/territoire",
  SURCHAUFFE_URBAINE_TERRITOIRE_AVEC_CODE: (codeInsee: string) =>
    `/surchauffe-urbaine/territoire?codeInsee=${codeInsee}`,
  SURCHAUFFE_URBAINE_FICHE_DIAGNOSTIC: (ficheDiagnosticSlug: string) =>
    `/surchauffe-urbaine/fiche-diagnostic/${ficheDiagnosticSlug}`,
  SURCHAUFFE_URBAINE_RISQUES_SANTE: "/surchauffe-urbaine/comprendre-les-risques-sur-la-sante",
  SURCHAUFFE_URBAINE_REPONDRE_URGENCE: "/surchauffe-urbaine/repondre-urgence-et-rafraichir-durablement",
  RETOUR_EXPERIENCE_PROJET: (slug: string) => `${PFMV_ROUTES.RETOURS_EXPERIENCE_PROJET}/${slug}`,
  INFO_CHARTE: "/charte-d-engagement-pour-le-rafraichissement-urbain",
  CONTACT: "/contact",
  NEWSLETTER: "/newsletter",
  WEBINAIRES: "/webinaires",
  CONNEXION: "/connexion",
  DECONNEXION: "/logout",
  ESPACE_PROJET: "/espace-projet",
  MON_PROFIL: "/info-perso",
  PREFERENCES_COMMUNICATION: "/info-perso#communication",
  MON_STATUT: "/statut-perso",
  CREATE_PROJET: "/espace-projet/creation-projet",
  CREATE_PROJET_WITH_PARAMS: (action: string, actionParam: string, callbackUrl: string) =>
    `/espace-projet/creation-projet?action=${action}&actionParam=${actionParam}&callbackUrl=${callbackUrl}`,
  ESPACE_PROJET_CREATION_ESTIMATION_SUFFIX: "/estimation/creation",
  RECHERCHE_GLOBALE: (query?: string) => `/recherche${query ? `?q=${query}` : ""}`,
  ESPACE_PROJET_FICHES_SOLUTION_LISTE_ALL: "/fiche-solution/liste",
  ESPACE_PROJET_ANNUAIRE_MAP_CONTACT: "/annuaire",
  ESPACE_PROJET_ANNUAIRE: (projetId: number) => `/espace-projet/${projetId}/annuaire`,
  ESPACE_PROJET_ANNUAIRE_MAP: "/annuaire#annuaire-map",
  ESPACE_PROJET_RETOURS_EXPERIENCE_DIAGNOSTIC: (projetId: number) =>
    `/espace-projet/${projetId}/diagnostic/prestation/retour-experience`,
  ESPACE_PROJET_REX_DIAGNOSTIC: (slug: string) => `/diagnostic/prestation/retour-experience/${slug}`,
  ESPACE_PROJET_FINANCEMENT_LISTE_ESTIMATION: "/financement",
  ESPACE_PROJET_TABLEAU_DE_BORD: "/tableau-de-bord",
  TABLEAU_DE_BORD: (projetId: number) => `/espace-projet/${projetId}/tableau-de-bord`,
  ESPACE_PROJET_STATUT_PROJET: (projetId: number) => `/espace-projet/${projetId}/statut-projet`,
  ESPACE_PROJET_BESOIN_AIDE: (projetId: number) => `/espace-projet/${projetId}/besoin-aide`,
  ESPACE_PROJET_UTILISATEURS_PROJET: (projetId: number) => `/espace-projet/${projetId}/utilisateurs-projet`,
  ESPACE_PROJET_SYNTHESE: (projetId: number) => `/espace-projet/${projetId}/projet-synthese`,
  ESPACE_PROJET_WITH_CURRENT_TAB: (tab: EspaceProjetTabsId) => `/espace-projet?tab=${tab}`,
  ESPACE_PROJET_FICHES_SOLUTIONS: (projetId: number) => `/espace-projet/${projetId}/fiche-solution`,
  ESPACE_PROJET_FICHES_SOLUTIONS_LISTE: (projetId: number) => `/espace-projet/${projetId}/fiche-solution/liste`,
  ESPACE_PROJET_FICHES_SOLUTIONS_LISTE_SUFFIX: "/fiche-solution/liste",
  ESPACE_PROJET_FICHES_SOLUTIONS_LISTE_ARBRE: (projetId: number) =>
    `/espace-projet/${projetId}/fiche-solution/liste/arbre`,
  ESPACE_PROJET_FICHES_SOLUTIONS_LISTE_ARBRE_SUFFIX: "/fiche-solution/liste/arbre",
  ESPACE_PROJET_FICHES_SOLUTIONS_LISTE_TOUTES_SOLUTIONS: (projetId: number) =>
    `/espace-projet/${projetId}/fiche-solution/liste/toutes-solutions`,
  ESPACE_PROJET_FICHES_SOLUTIONS_LISTE_TOUTES_SOLUTIONS_SUFFIX: "/fiche-solution/liste/toutes-solutions",
  ESPACE_PROJET_FICHES_SOLUTIONS_RECOMMANDATIONS: (projetId: number) =>
    `/espace-projet/${projetId}/fiche-solution/recommandations`,
  ESPACE_PROJET_DIAGNOSTIC_CHOIX_PARCOURS: (projetId: number) => `/espace-projet/${projetId}/diagnostic/choix-parcours`,
  ESPACE_PROJET_DIAGNOSTIC_CHOIX_PARCOURS_SUFFIX: "/diagnostic/choix-parcours",
  ESPACE_PROJET_DIAGNOSTIC_INDICATEURS_SUFFIX: "/diagnostic/indicateurs-environnementaux/presentation",
  ESPACE_PROJET_DIAGNOSTIC_PRESTATION_SUFFIX: "/diagnostic/prestation/liste",
  ESPACE_PROJET_DIAGNOSTIC_INDICATEURS_PRESENTATION: (projetId: number) =>
    `/espace-projet/${projetId}/diagnostic/indicateurs-environnementaux/presentation`,
  ESPACE_PROJET_DIAGNOSTIC_INDICATEURS_QUESTIONS: (projetId: number) =>
    `/espace-projet/${projetId}/diagnostic/indicateurs-environnementaux/questions`,
  ESPACE_PROJET_DIAGNOSTIC_INDICATEURS_RESULTATS: (projetId: number) =>
    `/espace-projet/${projetId}/diagnostic/indicateurs-environnementaux/resultats`,
  ESPACE_PROJET_DIAGNOSTIC_PRESTATION_LISTE: (projetId: number) =>
    `/espace-projet/${projetId}/diagnostic/prestation/liste`,
  ESPACE_PROJET_DIAGNOSTIC_MES_PRESTATIONS: (projetId: number) =>
    `/espace-projet/${projetId}/diagnostic/prestation/selection`,
  ESPACE_PROJET_FINANCEMENT: (projetId: number) => `/espace-projet/${projetId}/financement`,
  ESPACE_PROJET_FINANCEMENT_SELECTIONNER_AIDES_SUFFIX: "/financement/selectionner-aides",
  ESPACE_PROJET_FINANCEMENT_SELECTIONNER_AIDES: (projetId: number) =>
    `/espace-projet/${projetId}/financement/selectionner-aides`,
  ESPACE_PROJET_CREATION_ESTIMATION: (projetId: number) => `/espace-projet/${projetId}/estimation/creation`,
  ESPACE_PROJET_LISTE_ESTIMATION: (projetId: number, opener?: string) =>
    `/espace-projet/${projetId}/estimation/liste${(opener && `?open=${opener}`) || ""}`,
  ESPACE_PROJET_ESTIMATION_AJOUTER_SOLUTIONS: (projetId: number, estimationId: number) =>
    `/espace-projet/${projetId}/estimation/${estimationId}/ajouter-solutions`,
  ESPACE_PROJET_FICHES_SOLUTIONS_REX: (projetId: number, projetRexSlug: string) =>
    `/espace-projet/${projetId}/projet/${projetRexSlug}`,
  ESPACE_PROJET_FICHES_SOLUTIONS_LISTE_FICHE_SOLUTION: (projetId: number, ficheSolutionSlug: string) =>
    `/espace-projet/${projetId}/fiche-solution/${ficheSolutionSlug}`,
  ESPACE_PROJET_FICHE_DIAGNOSTIC: (projetId: number, ficheDiagnosticSlug: string) =>
    `/espace-projet/${projetId}/diagnostic/prestation/fiche-diagnostic/${ficheDiagnosticSlug}`,
  ESPACE_PROJET_INFO_PROJET: (projetId: number) => `/espace-projet/${projetId}/info-projet`,
  ESPACE_PROJET_FICHES_SOLUTIONS_LISTE_TYPE_FILTER: (projetId: number, typeFiche: Enum_Fichesolution_Type_Solution) =>
    `/espace-projet/${projetId}/fiche-solution/liste/toutes-solutions?` +
    `${TYPE_SOLUTION_FILTER_NAME}=${typeFiche}&defaultTab=toutesSolutions`,
  ESPACE_PROJET_RETOURS_EXPERIENCE_PROJET: (projetId: number) => `/espace-projet/${projetId}/projet`,
};

export const computeFullEspaceProjetUrlFromSuffix = (routeSuffx: string, idProjet: number) =>
  `${PFMV_ROUTES.ESPACE_PROJET}/${idProjet}${routeSuffx}`;

export const getFullUrl = (route: string): string => `${process.env.NEXT_PUBLIC_URL_SITE}${route}`;

export const GET_AIDES_TERRITOIRES_BY_AIDE_ID_URL = (aideId: number) =>
  `/api/get-aides-territoires-aide-by-aide-id?aideId=${aideId}`;

export const GET_AIDES_TERRITOIRES_BY_AIDE_TERRITOIRE_ID_URL = (aideTerritoireId: number) =>
  `/api/get-aides-territoires-aide-by-aide-territoire-id?aideTerritoireId=${aideTerritoireId}`;

export const SEARCH_AIDE_FOR_PROJET_URL = (
  projetId: number,
  ficheSolutionIds?: string[],
  userId?: string,
  updateUnselectedFs: boolean = false,
) => {
  const base = `/api/search-aides-for-projet?projetId=${projetId}${
    userId ? `&userId=${userId}` : ""
  }&updateUnselectedFs=${updateUnselectedFs}`;
  return ficheSolutionIds !== undefined ? `${base}&ficheSolutionIds=${JSON.stringify(ficheSolutionIds)}` : base;
};

export const GET_AVAILABLE_PROJETS_FOR_USER_URL = (userId: string) =>
  `/api/get-available-projets-for-user?userId=${userId}`;

export const GET_PUBLIC_PROJET_BY_ID = (projetId: number) => `/api/get-public-projet-by-id?projetId=${projetId}`;

export const GET_REX_WITH_CONTACTS_BY_ID = (rexId: string) => `/api/get-rex-with-contacts-by-id?rexId=${rexId}`;

export const GET_REX_BY_SLUG = (rexSlug: string) => `/api/get-rex-by-slug?rexSlug=${rexSlug}`;

export const POST_REVALIDATE_TAG = (tag?: string) => `/api/revalidate-cache?tag=${tag}`;

export const SEARCH_CLIMADIAG_PUBLIC_INFO = (search?: string) => `/api/search-climadiag-public-info?search=${search}`;
export const GET_CLIMADIAG_INFO_FOR_USER_PROJECTS = (userId: string) =>
  `/api/get-climadiag-info-for-user-projects?userId=${userId}`;
export const FUZZY_SEARCH = (search?: string) => `/api/fuzzy-search?q=${search}`;

export const GET_FICHE_DIAGNOSTIC_BY_IDS = (ficheDiagnosticIds: string[]) =>
  `/api/get-fiches-diagnostic?ficheDiagnosticIds=${JSON.stringify(ficheDiagnosticIds)}`;

export const GET_AIDE_DECISION_FIRST_STEPS_URL = "/api/get-aide-decision-first-step";

export const GET_AIDE_DECISION_STEP_URL = (slug: string) => `/api/get-aide-decision-step?slug=${slug}`;
