/* eslint-disable */
import * as types from './graphql';



/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query GetAllChartes($status: PublicationStatus, $retourExperienceFilters: RetourExperienceFiltersInput) {\n    chartes(status: $status) {\n      documentId\n      nom_collectivite\n      annee_signature\n      departement {\n        code\n        nom\n      }\n      retour_experiences(filters: $retourExperienceFilters) {\n        slug\n        titre\n      }\n    }\n  }\n": typeof types.GetAllChartesDocument,
    "\n  query GetFichesSolutionsComplete(\n    $status: PublicationStatus\n    $filters: FicheSolutionFiltersInput\n    $publishedFicheSolutionFilters: FicheSolutionFiltersInput\n    $solutionRetourExperienceFilters: SolutionRetourExperienceFiltersInput\n  ) {\n    ficheSolutions(status: $status, filters: $filters) {\n      ...FicheSolutionCardInfo\n      description\n      description_estimation\n      en_savoir_plus\n      cobenefices {\n        documentId\n        icone\n        description\n      }\n      contexte_titre\n      contexte_description\n      rafraichissement_attendu_description\n      solution_retour_experiences(filters: $solutionRetourExperienceFilters) {\n        retour_experience {\n          ...RetourExperienceCardInfo\n        }\n      }\n      fiches_solutions_complementaires(filters: $publishedFicheSolutionFilters) {\n        ...FicheSolutionCardInfo\n      }\n      credits\n      materiaux {\n        documentId\n        titre\n        image {\n          ...ImageInfo\n        }\n        description\n        cout_maximum_fourniture\n        cout_minimum_fourniture\n        cout_minimum_entretien\n        cout_maximum_entretien\n        cout_unite\n      }\n      cout_minimum_entretien\n      cout_maximum_entretien\n      cout_entretien_unite\n      cout_entretien_description\n      etapes_diagnostic {\n        id\n        titre\n        description\n      }\n      etapes_mise_en_oeuvre {\n        id\n        titre\n        description\n      }\n      etapes_entretien {\n        id\n        titre\n        description\n      }\n      point_vigilance\n      oups {\n        id\n        description\n        titre\n        solutions_reparatrices(filters: $publishedFicheSolutionFilters) {\n          ...FicheSolutionCardInfo\n        }\n      }\n      updatedAt\n      publishedAt\n    }\n  }\n": typeof types.GetFichesSolutionsCompleteDocument,
    "\n  query GetFichesSolutionsCard($status: PublicationStatus, $filters: FicheSolutionFiltersInput, $sort: [String]) {\n    ficheSolutions(status: $status, filters: $filters, sort: $sort) {\n      ...FicheSolutionCardInfo\n    }\n  }\n": typeof types.GetFichesSolutionsCardDocument,
    "\n  query GetFichesSolutionsCardWithCobenefices($status: PublicationStatus, $sort: [String]) {\n    ficheSolutions(status: $status, sort: $sort) {\n      ...FicheSolutionCardInfo\n      cobenefices {\n        documentId\n        icone\n        description\n      }\n    }\n  }\n": typeof types.GetFichesSolutionsCardWithCobeneficesDocument,
    "\n  fragment ImageInfo on UploadFile {\n    url\n    formats\n    caption\n  }\n": typeof types.ImageInfoFragmentDoc,
    "\n  fragment FicheSolutionCardInfo on FicheSolution {\n    documentId\n    titre\n    type_solution\n    description_courte\n    image_principale {\n      ...ImageInfo\n    }\n    cout_minimum\n    cout_maximum\n    cout_unite\n    baisse_temperature\n    portee_baisse_temperature\n    libelle_avantage_solution\n    delai_travaux_minimum\n    delai_travaux_maximum\n    types_espace\n    slug\n    aides_territoires_mots_cles\n  }\n": typeof types.FicheSolutionCardInfoFragmentDoc,
    "\n  fragment RetourExperienceCardInfo on RetourExperience {\n    documentId\n    titre\n    climat_actuel\n    climat_futur\n    slug\n    types_espaces\n    region {\n      code\n    }\n    image_principale {\n      ...ImageInfo\n    }\n  }\n": typeof types.RetourExperienceCardInfoFragmentDoc,
    "\n  query GetAllWebinaires($status: PublicationStatus) {\n    webinaires(status: $status, sort: \"jour_evenement:asc\") {\n      documentId\n      titre\n      description\n      lien_inscription\n      jour_evenement\n      heure_debut\n      heure_fin\n      lien_replay\n      lien_btn_secondaire\n      label_btn_secondaire\n    }\n  }\n": typeof types.GetAllWebinairesDocument,
};
const documents: Documents = {
    "\n  query GetAllChartes($status: PublicationStatus, $retourExperienceFilters: RetourExperienceFiltersInput) {\n    chartes(status: $status) {\n      documentId\n      nom_collectivite\n      annee_signature\n      departement {\n        code\n        nom\n      }\n      retour_experiences(filters: $retourExperienceFilters) {\n        slug\n        titre\n      }\n    }\n  }\n": types.GetAllChartesDocument,
    "\n  query GetFichesSolutionsComplete(\n    $status: PublicationStatus\n    $filters: FicheSolutionFiltersInput\n    $publishedFicheSolutionFilters: FicheSolutionFiltersInput\n    $solutionRetourExperienceFilters: SolutionRetourExperienceFiltersInput\n  ) {\n    ficheSolutions(status: $status, filters: $filters) {\n      ...FicheSolutionCardInfo\n      description\n      description_estimation\n      en_savoir_plus\n      cobenefices {\n        documentId\n        icone\n        description\n      }\n      contexte_titre\n      contexte_description\n      rafraichissement_attendu_description\n      solution_retour_experiences(filters: $solutionRetourExperienceFilters) {\n        retour_experience {\n          ...RetourExperienceCardInfo\n        }\n      }\n      fiches_solutions_complementaires(filters: $publishedFicheSolutionFilters) {\n        ...FicheSolutionCardInfo\n      }\n      credits\n      materiaux {\n        documentId\n        titre\n        image {\n          ...ImageInfo\n        }\n        description\n        cout_maximum_fourniture\n        cout_minimum_fourniture\n        cout_minimum_entretien\n        cout_maximum_entretien\n        cout_unite\n      }\n      cout_minimum_entretien\n      cout_maximum_entretien\n      cout_entretien_unite\n      cout_entretien_description\n      etapes_diagnostic {\n        id\n        titre\n        description\n      }\n      etapes_mise_en_oeuvre {\n        id\n        titre\n        description\n      }\n      etapes_entretien {\n        id\n        titre\n        description\n      }\n      point_vigilance\n      oups {\n        id\n        description\n        titre\n        solutions_reparatrices(filters: $publishedFicheSolutionFilters) {\n          ...FicheSolutionCardInfo\n        }\n      }\n      updatedAt\n      publishedAt\n    }\n  }\n": types.GetFichesSolutionsCompleteDocument,
    "\n  query GetFichesSolutionsCard($status: PublicationStatus, $filters: FicheSolutionFiltersInput, $sort: [String]) {\n    ficheSolutions(status: $status, filters: $filters, sort: $sort) {\n      ...FicheSolutionCardInfo\n    }\n  }\n": types.GetFichesSolutionsCardDocument,
    "\n  query GetFichesSolutionsCardWithCobenefices($status: PublicationStatus, $sort: [String]) {\n    ficheSolutions(status: $status, sort: $sort) {\n      ...FicheSolutionCardInfo\n      cobenefices {\n        documentId\n        icone\n        description\n      }\n    }\n  }\n": types.GetFichesSolutionsCardWithCobeneficesDocument,
    "\n  fragment ImageInfo on UploadFile {\n    url\n    formats\n    caption\n  }\n": types.ImageInfoFragmentDoc,
    "\n  fragment FicheSolutionCardInfo on FicheSolution {\n    documentId\n    titre\n    type_solution\n    description_courte\n    image_principale {\n      ...ImageInfo\n    }\n    cout_minimum\n    cout_maximum\n    cout_unite\n    baisse_temperature\n    portee_baisse_temperature\n    libelle_avantage_solution\n    delai_travaux_minimum\n    delai_travaux_maximum\n    types_espace\n    slug\n    aides_territoires_mots_cles\n  }\n": types.FicheSolutionCardInfoFragmentDoc,
    "\n  fragment RetourExperienceCardInfo on RetourExperience {\n    documentId\n    titre\n    climat_actuel\n    climat_futur\n    slug\n    types_espaces\n    region {\n      code\n    }\n    image_principale {\n      ...ImageInfo\n    }\n  }\n": types.RetourExperienceCardInfoFragmentDoc,
    "\n  query GetAllWebinaires($status: PublicationStatus) {\n    webinaires(status: $status, sort: \"jour_evenement:asc\") {\n      documentId\n      titre\n      description\n      lien_inscription\n      jour_evenement\n      heure_debut\n      heure_fin\n      lien_replay\n      lien_btn_secondaire\n      label_btn_secondaire\n    }\n  }\n": types.GetAllWebinairesDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllChartes($status: PublicationStatus, $retourExperienceFilters: RetourExperienceFiltersInput) {\n    chartes(status: $status) {\n      documentId\n      nom_collectivite\n      annee_signature\n      departement {\n        code\n        nom\n      }\n      retour_experiences(filters: $retourExperienceFilters) {\n        slug\n        titre\n      }\n    }\n  }\n"): typeof import('./graphql').GetAllChartesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetFichesSolutionsComplete(\n    $status: PublicationStatus\n    $filters: FicheSolutionFiltersInput\n    $publishedFicheSolutionFilters: FicheSolutionFiltersInput\n    $solutionRetourExperienceFilters: SolutionRetourExperienceFiltersInput\n  ) {\n    ficheSolutions(status: $status, filters: $filters) {\n      ...FicheSolutionCardInfo\n      description\n      description_estimation\n      en_savoir_plus\n      cobenefices {\n        documentId\n        icone\n        description\n      }\n      contexte_titre\n      contexte_description\n      rafraichissement_attendu_description\n      solution_retour_experiences(filters: $solutionRetourExperienceFilters) {\n        retour_experience {\n          ...RetourExperienceCardInfo\n        }\n      }\n      fiches_solutions_complementaires(filters: $publishedFicheSolutionFilters) {\n        ...FicheSolutionCardInfo\n      }\n      credits\n      materiaux {\n        documentId\n        titre\n        image {\n          ...ImageInfo\n        }\n        description\n        cout_maximum_fourniture\n        cout_minimum_fourniture\n        cout_minimum_entretien\n        cout_maximum_entretien\n        cout_unite\n      }\n      cout_minimum_entretien\n      cout_maximum_entretien\n      cout_entretien_unite\n      cout_entretien_description\n      etapes_diagnostic {\n        id\n        titre\n        description\n      }\n      etapes_mise_en_oeuvre {\n        id\n        titre\n        description\n      }\n      etapes_entretien {\n        id\n        titre\n        description\n      }\n      point_vigilance\n      oups {\n        id\n        description\n        titre\n        solutions_reparatrices(filters: $publishedFicheSolutionFilters) {\n          ...FicheSolutionCardInfo\n        }\n      }\n      updatedAt\n      publishedAt\n    }\n  }\n"): typeof import('./graphql').GetFichesSolutionsCompleteDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetFichesSolutionsCard($status: PublicationStatus, $filters: FicheSolutionFiltersInput, $sort: [String]) {\n    ficheSolutions(status: $status, filters: $filters, sort: $sort) {\n      ...FicheSolutionCardInfo\n    }\n  }\n"): typeof import('./graphql').GetFichesSolutionsCardDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetFichesSolutionsCardWithCobenefices($status: PublicationStatus, $sort: [String]) {\n    ficheSolutions(status: $status, sort: $sort) {\n      ...FicheSolutionCardInfo\n      cobenefices {\n        documentId\n        icone\n        description\n      }\n    }\n  }\n"): typeof import('./graphql').GetFichesSolutionsCardWithCobeneficesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ImageInfo on UploadFile {\n    url\n    formats\n    caption\n  }\n"): typeof import('./graphql').ImageInfoFragmentDoc;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment FicheSolutionCardInfo on FicheSolution {\n    documentId\n    titre\n    type_solution\n    description_courte\n    image_principale {\n      ...ImageInfo\n    }\n    cout_minimum\n    cout_maximum\n    cout_unite\n    baisse_temperature\n    portee_baisse_temperature\n    libelle_avantage_solution\n    delai_travaux_minimum\n    delai_travaux_maximum\n    types_espace\n    slug\n    aides_territoires_mots_cles\n  }\n"): typeof import('./graphql').FicheSolutionCardInfoFragmentDoc;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment RetourExperienceCardInfo on RetourExperience {\n    documentId\n    titre\n    climat_actuel\n    climat_futur\n    slug\n    types_espaces\n    region {\n      code\n    }\n    image_principale {\n      ...ImageInfo\n    }\n  }\n"): typeof import('./graphql').RetourExperienceCardInfoFragmentDoc;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllWebinaires($status: PublicationStatus) {\n    webinaires(status: $status, sort: \"jour_evenement:asc\") {\n      documentId\n      titre\n      description\n      lien_inscription\n      jour_evenement\n      heure_debut\n      heure_fin\n      lien_replay\n      lien_btn_secondaire\n      label_btn_secondaire\n    }\n  }\n"): typeof import('./graphql').GetAllWebinairesDocument;


export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}
