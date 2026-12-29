/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AideDecisionEtapeFiltersInput = {
  and?: Array<AideDecisionEtapeFiltersInput | null | undefined> | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  description?: StringFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  etape_precedente?: AideDecisionEtapeFiltersInput | null | undefined;
  etapes_suivantes?: AideDecisionEtapeFiltersInput | null | undefined;
  fiches_solutions?: FicheSolutionFiltersInput | null | undefined;
  nom?: StringFilterInput | null | undefined;
  not?: AideDecisionEtapeFiltersInput | null | undefined;
  or?: Array<AideDecisionEtapeFiltersInput | null | undefined> | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  question_suivante?: StringFilterInput | null | undefined;
  rank?: IntFilterInput | null | undefined;
  slug?: StringFilterInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type BooleanFilterInput = {
  and?: Array<boolean | null | undefined> | null | undefined;
  between?: Array<boolean | null | undefined> | null | undefined;
  contains?: boolean | null | undefined;
  containsi?: boolean | null | undefined;
  endsWith?: boolean | null | undefined;
  eq?: boolean | null | undefined;
  eqi?: boolean | null | undefined;
  gt?: boolean | null | undefined;
  gte?: boolean | null | undefined;
  in?: Array<boolean | null | undefined> | null | undefined;
  lt?: boolean | null | undefined;
  lte?: boolean | null | undefined;
  ne?: boolean | null | undefined;
  nei?: boolean | null | undefined;
  not?: BooleanFilterInput | null | undefined;
  notContains?: boolean | null | undefined;
  notContainsi?: boolean | null | undefined;
  notIn?: Array<boolean | null | undefined> | null | undefined;
  notNull?: boolean | null | undefined;
  null?: boolean | null | undefined;
  or?: Array<boolean | null | undefined> | null | undefined;
  startsWith?: boolean | null | undefined;
};

export type CharteFiltersInput = {
  and?: Array<CharteFiltersInput | null | undefined> | null | undefined;
  annee_signature?: StringFilterInput | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  departement?: DepartementFiltersInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  nom_collectivite?: StringFilterInput | null | undefined;
  not?: CharteFiltersInput | null | undefined;
  or?: Array<CharteFiltersInput | null | undefined> | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  retour_experiences?: RetourExperienceFiltersInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type CobeneficeFiltersInput = {
  and?: Array<CobeneficeFiltersInput | null | undefined> | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  description?: StringFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  fiches_solutions?: FicheSolutionFiltersInput | null | undefined;
  icone?: StringFilterInput | null | undefined;
  not?: CobeneficeFiltersInput | null | undefined;
  or?: Array<CobeneficeFiltersInput | null | undefined> | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type ComponentCommonCitationFiltersInput = {
  and?: Array<ComponentCommonCitationFiltersInput | null | undefined> | null | undefined;
  auteur?: StringFilterInput | null | undefined;
  not?: ComponentCommonCitationFiltersInput | null | undefined;
  or?: Array<ComponentCommonCitationFiltersInput | null | undefined> | null | undefined;
  texte?: StringFilterInput | null | undefined;
};

export type ComponentCommonImageWithCaptionFiltersInput = {
  and?: Array<ComponentCommonImageWithCaptionFiltersInput | null | undefined> | null | undefined;
  caption?: StringFilterInput | null | undefined;
  not?: ComponentCommonImageWithCaptionFiltersInput | null | undefined;
  or?: Array<ComponentCommonImageWithCaptionFiltersInput | null | undefined> | null | undefined;
};

export type ComponentFicheDiagnosticEtapeMiseEnOeuvreFiltersInput = {
  and?: Array<ComponentFicheDiagnosticEtapeMiseEnOeuvreFiltersInput | null | undefined> | null | undefined;
  description?: StringFilterInput | null | undefined;
  not?: ComponentFicheDiagnosticEtapeMiseEnOeuvreFiltersInput | null | undefined;
  or?: Array<ComponentFicheDiagnosticEtapeMiseEnOeuvreFiltersInput | null | undefined> | null | undefined;
  titre?: StringFilterInput | null | undefined;
};

export type ComponentFicheDiagnosticUtiliteMethodeFiltersInput = {
  and?: Array<ComponentFicheDiagnosticUtiliteMethodeFiltersInput | null | undefined> | null | undefined;
  description?: StringFilterInput | null | undefined;
  not?: ComponentFicheDiagnosticUtiliteMethodeFiltersInput | null | undefined;
  or?: Array<ComponentFicheDiagnosticUtiliteMethodeFiltersInput | null | undefined> | null | undefined;
};

export type ComponentFicheSolutionEtapeDiagnosticFiltersInput = {
  and?: Array<ComponentFicheSolutionEtapeDiagnosticFiltersInput | null | undefined> | null | undefined;
  description?: StringFilterInput | null | undefined;
  not?: ComponentFicheSolutionEtapeDiagnosticFiltersInput | null | undefined;
  or?: Array<ComponentFicheSolutionEtapeDiagnosticFiltersInput | null | undefined> | null | undefined;
  titre?: StringFilterInput | null | undefined;
};

export type ComponentFicheSolutionEtapeEntretienFiltersInput = {
  and?: Array<ComponentFicheSolutionEtapeEntretienFiltersInput | null | undefined> | null | undefined;
  description?: StringFilterInput | null | undefined;
  not?: ComponentFicheSolutionEtapeEntretienFiltersInput | null | undefined;
  or?: Array<ComponentFicheSolutionEtapeEntretienFiltersInput | null | undefined> | null | undefined;
  titre?: StringFilterInput | null | undefined;
};

export type ComponentFicheSolutionEtapeMiseEnOeuvreFiltersInput = {
  and?: Array<ComponentFicheSolutionEtapeMiseEnOeuvreFiltersInput | null | undefined> | null | undefined;
  description?: StringFilterInput | null | undefined;
  not?: ComponentFicheSolutionEtapeMiseEnOeuvreFiltersInput | null | undefined;
  or?: Array<ComponentFicheSolutionEtapeMiseEnOeuvreFiltersInput | null | undefined> | null | undefined;
  titre?: StringFilterInput | null | undefined;
};

export type ComponentFicheSolutionOupsFiltersInput = {
  and?: Array<ComponentFicheSolutionOupsFiltersInput | null | undefined> | null | undefined;
  description?: StringFilterInput | null | undefined;
  not?: ComponentFicheSolutionOupsFiltersInput | null | undefined;
  or?: Array<ComponentFicheSolutionOupsFiltersInput | null | undefined> | null | undefined;
  solutions_reparatrices?: FicheSolutionFiltersInput | null | undefined;
  titre?: StringFilterInput | null | undefined;
};

export type ComponentRetourExperienceCalendrierFiltersInput = {
  and?: Array<ComponentRetourExperienceCalendrierFiltersInput | null | undefined> | null | undefined;
  date?: StringFilterInput | null | undefined;
  description?: StringFilterInput | null | undefined;
  not?: ComponentRetourExperienceCalendrierFiltersInput | null | undefined;
  or?: Array<ComponentRetourExperienceCalendrierFiltersInput | null | undefined> | null | undefined;
  titre?: StringFilterInput | null | undefined;
};

export type ComponentRetourExperienceContactFiltersInput = {
  and?: Array<ComponentRetourExperienceContactFiltersInput | null | undefined> | null | undefined;
  email?: StringFilterInput | null | undefined;
  label?: StringFilterInput | null | undefined;
  nom?: StringFilterInput | null | undefined;
  not?: ComponentRetourExperienceContactFiltersInput | null | undefined;
  or?: Array<ComponentRetourExperienceContactFiltersInput | null | undefined> | null | undefined;
  site_internet?: StringFilterInput | null | undefined;
  sous_type_de_contact?: StringFilterInput | null | undefined;
  telephone?: StringFilterInput | null | undefined;
  type_de_contact?: StringFilterInput | null | undefined;
};

export type ComponentRetourExperienceSituationFiltersInput = {
  and?: Array<ComponentRetourExperienceSituationFiltersInput | null | undefined> | null | undefined;
  description?: StringFilterInput | null | undefined;
  not?: ComponentRetourExperienceSituationFiltersInput | null | undefined;
  or?: Array<ComponentRetourExperienceSituationFiltersInput | null | undefined> | null | undefined;
};

export type DateTimeFilterInput = {
  and?: Array<string | null | undefined> | null | undefined;
  between?: Array<string | null | undefined> | null | undefined;
  contains?: string | null | undefined;
  containsi?: string | null | undefined;
  endsWith?: string | null | undefined;
  eq?: string | null | undefined;
  eqi?: string | null | undefined;
  gt?: string | null | undefined;
  gte?: string | null | undefined;
  in?: Array<string | null | undefined> | null | undefined;
  lt?: string | null | undefined;
  lte?: string | null | undefined;
  ne?: string | null | undefined;
  nei?: string | null | undefined;
  not?: DateTimeFilterInput | null | undefined;
  notContains?: string | null | undefined;
  notContainsi?: string | null | undefined;
  notIn?: Array<string | null | undefined> | null | undefined;
  notNull?: boolean | null | undefined;
  null?: boolean | null | undefined;
  or?: Array<string | null | undefined> | null | undefined;
  startsWith?: string | null | undefined;
};

export type DepartementFiltersInput = {
  and?: Array<DepartementFiltersInput | null | undefined> | null | undefined;
  code?: StringFilterInput | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  nom?: StringFilterInput | null | undefined;
  not?: DepartementFiltersInput | null | undefined;
  or?: Array<DepartementFiltersInput | null | undefined> | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type Enum_Cobenefice_Icone =
  | 'abriter_biodiversite'
  | 'ameliorer_bien_etre_sante'
  | 'ameliorer_qualite_air'
  | 'creer_lien_social'
  | 'faire_economies_eau_potable'
  | 'filtrer_pollutions_preserver_qualite_eaux'
  | 'gerer_eaux_pluviales'
  | 'prevenir_risques_innondation'
  | 'prolongee_durabilite_equipement'
  | 'reduide_place_voiture_en_ville'
  | 'reduire_consommations_energetiques'
  | 'reduire_nuisances_sonores'
  | 'rendre_espaces_publics_plus_accueillants'
  | 'rendre_ville_plus_ludique'
  | 'sensibiliser_vivant_nature'
  | 'sequestrer_du_carbone';

export type Enum_Componentretourexperiencecontact_Sous_Type_De_Contact =
  | 'agence_architecture'
  | 'agence_communication'
  | 'agence_conception_lumiere'
  | 'agence_eau'
  | 'agence_paysagiste'
  | 'agence_urbanisme'
  | 'amenageur'
  | 'assistance_maitrise_ouvrage'
  | 'association'
  | 'bailleur_social'
  | 'bureau_etude_ingenierie'
  | 'bureau_etude_technique'
  | 'caue'
  | 'collectif'
  | 'collectivite'
  | 'entreprise_privee'
  | 'etablissement_public'
  | 'federation'
  | 'institut'
  | 'laboratoire_recherche'
  | 'pole_innovation'
  | 'pole_universitaire'
  | 'societe_arboriculture'
  | 'syndic_copropriete'
  | 'syndicat_mixte';

export type Enum_Componentretourexperiencecontact_Type_De_Contact =
  | 'collectivite'
  | 'conception_et_realisation'
  | 'concertation_citoyenne'
  | 'conseil'
  | 'groupements'
  | 'recherche_et_innovation'
  | 'structure_publique';

export type Enum_Fichediagnostic_Methode =
  | 'analyse_spatiale'
  | 'enquete'
  | 'modelisation_spatiale'
  | 'observation'
  | 'simulation_numerique';

export type Enum_Fichesolution_Cout_Entretien_Unite =
  | 'kiloWatt'
  | 'lineaire'
  | 'megaWattHeure'
  | 'metreCarre'
  | 'metreCube'
  | 'unite';

export type Enum_Fichesolution_Cout_Unite =
  | 'megaWattHeure'
  | 'metreCarre';

export type Enum_Fichesolution_Portee_Baisse_Temperature =
  | 'air'
  | 'interieur'
  | 'ressentie'
  | 'surface';

export type Enum_Fichesolution_Type_Solution =
  | 'bleue'
  | 'douce'
  | 'grise'
  | 'verte';

export type Enum_Materiau_Cout_Unite =
  | 'kiloWatt'
  | 'lineaire'
  | 'megaWattHeure'
  | 'metreCarre'
  | 'metreCube'
  | 'unite';

export type Enum_Retourexperience_Climat_Actuel =
  | 'equatorial'
  | 'mediterraneen'
  | 'oceanique'
  | 'semi_aride'
  | 'semi_continental'
  | 'tempere'
  | 'tropical';

export type Enum_Retourexperience_Climat_Futur =
  | 'equatorial'
  | 'mediterraneen'
  | 'oceanique'
  | 'semi_aride'
  | 'semi_continental'
  | 'tempere'
  | 'tropical';

export type Enum_Retourexperience_Temporalite =
  | 'court_terme'
  | 'long_terme'
  | 'moyen_terme';

export type FicheDiagnosticFiltersInput = {
  and?: Array<FicheDiagnosticFiltersInput | null | undefined> | null | undefined;
  avantage_description?: StringFilterInput | null | undefined;
  besoin?: StringFilterInput | null | undefined;
  cout_max?: IntFilterInput | null | undefined;
  cout_min?: IntFilterInput | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  delai_max?: FloatFilterInput | null | undefined;
  delai_min?: FloatFilterInput | null | undefined;
  description?: StringFilterInput | null | undefined;
  description_courte?: StringFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  echelle_thermique?: JsonFilterInput | null | undefined;
  en_savoir_plus_description?: StringFilterInput | null | undefined;
  etapes_mise_en_oeuvre?: ComponentFicheDiagnosticEtapeMiseEnOeuvreFiltersInput | null | undefined;
  explication_source?: StringFilterInput | null | undefined;
  fiches_diagnostics_associees?: FicheDiagnosticFiltersInput | null | undefined;
  indicateurs?: StringFilterInput | null | undefined;
  lien_rex_diagnostics?: LienRexDiagnosticFiltersInput | null | undefined;
  materiel?: StringFilterInput | null | undefined;
  methode?: StringFilterInput | null | undefined;
  nom_scientifique?: StringFilterInput | null | undefined;
  not?: FicheDiagnosticFiltersInput | null | undefined;
  objectifs?: ComponentFicheDiagnosticUtiliteMethodeFiltersInput | null | undefined;
  or?: Array<FicheDiagnosticFiltersInput | null | undefined> | null | undefined;
  partenaire?: StringFilterInput | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  slug?: StringFilterInput | null | undefined;
  titre?: StringFilterInput | null | undefined;
  type_livrables?: StringFilterInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
  vigilance_description?: StringFilterInput | null | undefined;
};

export type FicheSolutionFiltersInput = {
  aides_territoires_mots_cles?: StringFilterInput | null | undefined;
  and?: Array<FicheSolutionFiltersInput | null | undefined> | null | undefined;
  baisse_temperature?: FloatFilterInput | null | undefined;
  cobenefices?: CobeneficeFiltersInput | null | undefined;
  contexte_description?: StringFilterInput | null | undefined;
  contexte_titre?: StringFilterInput | null | undefined;
  cout_entretien_description?: StringFilterInput | null | undefined;
  cout_entretien_unite?: StringFilterInput | null | undefined;
  cout_maximum?: IntFilterInput | null | undefined;
  cout_maximum_entretien?: IntFilterInput | null | undefined;
  cout_minimum?: IntFilterInput | null | undefined;
  cout_minimum_entretien?: IntFilterInput | null | undefined;
  cout_unite?: StringFilterInput | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  credits?: StringFilterInput | null | undefined;
  delai_travaux_maximum?: IntFilterInput | null | undefined;
  delai_travaux_minimum?: IntFilterInput | null | undefined;
  description?: StringFilterInput | null | undefined;
  description_courte?: StringFilterInput | null | undefined;
  description_estimation?: StringFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  en_savoir_plus?: StringFilterInput | null | undefined;
  etapes_diagnostic?: ComponentFicheSolutionEtapeDiagnosticFiltersInput | null | undefined;
  etapes_entretien?: ComponentFicheSolutionEtapeEntretienFiltersInput | null | undefined;
  etapes_mise_en_oeuvre?: ComponentFicheSolutionEtapeMiseEnOeuvreFiltersInput | null | undefined;
  fiches_solutions_complementaires?: FicheSolutionFiltersInput | null | undefined;
  libelle_avantage_solution?: StringFilterInput | null | undefined;
  materiaux?: MateriauFiltersInput | null | undefined;
  not?: FicheSolutionFiltersInput | null | undefined;
  or?: Array<FicheSolutionFiltersInput | null | undefined> | null | undefined;
  oups?: ComponentFicheSolutionOupsFiltersInput | null | undefined;
  point_vigilance?: StringFilterInput | null | undefined;
  portee_baisse_temperature?: StringFilterInput | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  rafraichissement_attendu_description?: StringFilterInput | null | undefined;
  slug?: StringFilterInput | null | undefined;
  solution_retour_experiences?: SolutionRetourExperienceFiltersInput | null | undefined;
  titre?: StringFilterInput | null | undefined;
  type_solution?: StringFilterInput | null | undefined;
  types_espace?: JsonFilterInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type FloatFilterInput = {
  and?: Array<number | null | undefined> | null | undefined;
  between?: Array<number | null | undefined> | null | undefined;
  contains?: number | null | undefined;
  containsi?: number | null | undefined;
  endsWith?: number | null | undefined;
  eq?: number | null | undefined;
  eqi?: number | null | undefined;
  gt?: number | null | undefined;
  gte?: number | null | undefined;
  in?: Array<number | null | undefined> | null | undefined;
  lt?: number | null | undefined;
  lte?: number | null | undefined;
  ne?: number | null | undefined;
  nei?: number | null | undefined;
  not?: FloatFilterInput | null | undefined;
  notContains?: number | null | undefined;
  notContainsi?: number | null | undefined;
  notIn?: Array<number | null | undefined> | null | undefined;
  notNull?: boolean | null | undefined;
  null?: boolean | null | undefined;
  or?: Array<number | null | undefined> | null | undefined;
  startsWith?: number | null | undefined;
};

export type IdFilterInput = {
  and?: Array<string | null | undefined> | null | undefined;
  between?: Array<string | null | undefined> | null | undefined;
  contains?: string | null | undefined;
  containsi?: string | null | undefined;
  endsWith?: string | null | undefined;
  eq?: string | null | undefined;
  eqi?: string | null | undefined;
  gt?: string | null | undefined;
  gte?: string | null | undefined;
  in?: Array<string | null | undefined> | null | undefined;
  lt?: string | null | undefined;
  lte?: string | null | undefined;
  ne?: string | null | undefined;
  nei?: string | null | undefined;
  not?: IdFilterInput | null | undefined;
  notContains?: string | null | undefined;
  notContainsi?: string | null | undefined;
  notIn?: Array<string | null | undefined> | null | undefined;
  notNull?: boolean | null | undefined;
  null?: boolean | null | undefined;
  or?: Array<string | null | undefined> | null | undefined;
  startsWith?: string | null | undefined;
};

export type IntFilterInput = {
  and?: Array<number | null | undefined> | null | undefined;
  between?: Array<number | null | undefined> | null | undefined;
  contains?: number | null | undefined;
  containsi?: number | null | undefined;
  endsWith?: number | null | undefined;
  eq?: number | null | undefined;
  eqi?: number | null | undefined;
  gt?: number | null | undefined;
  gte?: number | null | undefined;
  in?: Array<number | null | undefined> | null | undefined;
  lt?: number | null | undefined;
  lte?: number | null | undefined;
  ne?: number | null | undefined;
  nei?: number | null | undefined;
  not?: IntFilterInput | null | undefined;
  notContains?: number | null | undefined;
  notContainsi?: number | null | undefined;
  notIn?: Array<number | null | undefined> | null | undefined;
  notNull?: boolean | null | undefined;
  null?: boolean | null | undefined;
  or?: Array<number | null | undefined> | null | undefined;
  startsWith?: number | null | undefined;
};

export type JsonFilterInput = {
  and?: Array<unknown> | null | undefined;
  between?: Array<unknown> | null | undefined;
  contains?: unknown;
  containsi?: unknown;
  endsWith?: unknown;
  eq?: unknown;
  eqi?: unknown;
  gt?: unknown;
  gte?: unknown;
  in?: Array<unknown> | null | undefined;
  lt?: unknown;
  lte?: unknown;
  ne?: unknown;
  nei?: unknown;
  not?: JsonFilterInput | null | undefined;
  notContains?: unknown;
  notContainsi?: unknown;
  notIn?: Array<unknown> | null | undefined;
  notNull?: boolean | null | undefined;
  null?: boolean | null | undefined;
  or?: Array<unknown> | null | undefined;
  startsWith?: unknown;
};

export type LienRexDiagnosticFiltersInput = {
  and?: Array<LienRexDiagnosticFiltersInput | null | undefined> | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  description?: StringFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  fiche_diagnostic?: FicheDiagnosticFiltersInput | null | undefined;
  not?: LienRexDiagnosticFiltersInput | null | undefined;
  or?: Array<LienRexDiagnosticFiltersInput | null | undefined> | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  retour_experience_diagnostic?: RetourExperienceDiagnosticFiltersInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type MateriauFiltersInput = {
  and?: Array<MateriauFiltersInput | null | undefined> | null | undefined;
  cout_maximum_entretien?: IntFilterInput | null | undefined;
  cout_maximum_fourniture?: IntFilterInput | null | undefined;
  cout_minimum_entretien?: IntFilterInput | null | undefined;
  cout_minimum_fourniture?: IntFilterInput | null | undefined;
  cout_unite?: StringFilterInput | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  description?: StringFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  fiches_solution?: FicheSolutionFiltersInput | null | undefined;
  not?: MateriauFiltersInput | null | undefined;
  or?: Array<MateriauFiltersInput | null | undefined> | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  titre?: StringFilterInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type ObjectifDeveloppementDurableFiltersInput = {
  and?: Array<ObjectifDeveloppementDurableFiltersInput | null | undefined> | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  description?: StringFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  not?: ObjectifDeveloppementDurableFiltersInput | null | undefined;
  numero?: IntFilterInput | null | undefined;
  or?: Array<ObjectifDeveloppementDurableFiltersInput | null | undefined> | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type PublicationStatus =
  | 'DRAFT'
  | 'PUBLISHED';

export type RegionFiltersInput = {
  and?: Array<RegionFiltersInput | null | undefined> | null | undefined;
  code?: StringFilterInput | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  nom?: StringFilterInput | null | undefined;
  not?: RegionFiltersInput | null | undefined;
  or?: Array<RegionFiltersInput | null | undefined> | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type RetourExperienceDiagnosticFiltersInput = {
  and?: Array<RetourExperienceDiagnosticFiltersInput | null | undefined> | null | undefined;
  annee_realisation?: StringFilterInput | null | undefined;
  apres?: StringFilterInput | null | undefined;
  besoin?: StringFilterInput | null | undefined;
  citations?: ComponentCommonCitationFiltersInput | null | undefined;
  climat_actuel?: StringFilterInput | null | undefined;
  climat_futur?: StringFilterInput | null | undefined;
  collectivite_info?: StringFilterInput | null | undefined;
  contacts?: ComponentRetourExperienceContactFiltersInput | null | undefined;
  cout_description?: StringFilterInput | null | undefined;
  cout_euro?: IntFilterInput | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  credits?: StringFilterInput | null | undefined;
  description?: StringFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  financements?: StringFilterInput | null | undefined;
  lien_rex_diagnostics?: LienRexDiagnosticFiltersInput | null | undefined;
  lieu?: StringFilterInput | null | undefined;
  location?: JsonFilterInput | null | undefined;
  not?: RetourExperienceDiagnosticFiltersInput | null | undefined;
  or?: Array<RetourExperienceDiagnosticFiltersInput | null | undefined> | null | undefined;
  points_vigilance?: StringFilterInput | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  resultats?: StringFilterInput | null | undefined;
  resultats_images?: ComponentCommonImageWithCaptionFiltersInput | null | undefined;
  retour_experience_diagnostics?: RetourExperienceDiagnosticFiltersInput | null | undefined;
  slug?: StringFilterInput | null | undefined;
  titre?: StringFilterInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type RetourExperienceFiltersInput = {
  and?: Array<RetourExperienceFiltersInput | null | undefined> | null | undefined;
  calendrier?: ComponentRetourExperienceCalendrierFiltersInput | null | undefined;
  charte?: CharteFiltersInput | null | undefined;
  citations?: ComponentCommonCitationFiltersInput | null | undefined;
  climat_actuel?: StringFilterInput | null | undefined;
  climat_futur?: StringFilterInput | null | undefined;
  contact?: StringFilterInput | null | undefined;
  contacts?: ComponentRetourExperienceContactFiltersInput | null | undefined;
  cout?: StringFilterInput | null | undefined;
  cout_euro?: IntFilterInput | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  credits?: StringFilterInput | null | undefined;
  description?: StringFilterInput | null | undefined;
  difficultes?: StringFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  echelle?: StringFilterInput | null | undefined;
  export_aquagir?: BooleanFilterInput | null | undefined;
  financement?: StringFilterInput | null | undefined;
  location?: JsonFilterInput | null | undefined;
  not?: RetourExperienceFiltersInput | null | undefined;
  odds?: ObjectifDeveloppementDurableFiltersInput | null | undefined;
  or?: Array<RetourExperienceFiltersInput | null | undefined> | null | undefined;
  partenaires?: StringFilterInput | null | undefined;
  porteur?: StringFilterInput | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  rank?: IntFilterInput | null | undefined;
  region?: RegionFiltersInput | null | undefined;
  ressources?: StringFilterInput | null | undefined;
  retour_experiences?: RetourExperienceFiltersInput | null | undefined;
  situation_apres?: ComponentRetourExperienceSituationFiltersInput | null | undefined;
  situation_avant?: ComponentRetourExperienceSituationFiltersInput | null | undefined;
  slug?: StringFilterInput | null | undefined;
  solution_retour_experiences?: SolutionRetourExperienceFiltersInput | null | undefined;
  temporalite?: StringFilterInput | null | undefined;
  titre?: StringFilterInput | null | undefined;
  types_espaces?: JsonFilterInput | null | undefined;
  types_solutions?: JsonFilterInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type SolutionRetourExperienceFiltersInput = {
  and?: Array<SolutionRetourExperienceFiltersInput | null | undefined> | null | undefined;
  createdAt?: DateTimeFilterInput | null | undefined;
  description?: StringFilterInput | null | undefined;
  documentId?: IdFilterInput | null | undefined;
  fiche_solution?: FicheSolutionFiltersInput | null | undefined;
  not?: SolutionRetourExperienceFiltersInput | null | undefined;
  or?: Array<SolutionRetourExperienceFiltersInput | null | undefined> | null | undefined;
  publishedAt?: DateTimeFilterInput | null | undefined;
  retour_experience?: RetourExperienceFiltersInput | null | undefined;
  titre?: StringFilterInput | null | undefined;
  updatedAt?: DateTimeFilterInput | null | undefined;
};

export type StringFilterInput = {
  and?: Array<string | null | undefined> | null | undefined;
  between?: Array<string | null | undefined> | null | undefined;
  contains?: string | null | undefined;
  containsi?: string | null | undefined;
  endsWith?: string | null | undefined;
  eq?: string | null | undefined;
  eqi?: string | null | undefined;
  gt?: string | null | undefined;
  gte?: string | null | undefined;
  in?: Array<string | null | undefined> | null | undefined;
  lt?: string | null | undefined;
  lte?: string | null | undefined;
  ne?: string | null | undefined;
  nei?: string | null | undefined;
  not?: StringFilterInput | null | undefined;
  notContains?: string | null | undefined;
  notContainsi?: string | null | undefined;
  notIn?: Array<string | null | undefined> | null | undefined;
  notNull?: boolean | null | undefined;
  null?: boolean | null | undefined;
  or?: Array<string | null | undefined> | null | undefined;
  startsWith?: string | null | undefined;
};

export type GetAideDecisionEtapesQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  filters?: AideDecisionEtapeFiltersInput | null | undefined;
  sort?: Array<string | null | undefined> | string | null | undefined;
  publishedFicheSolutionFilters?: FicheSolutionFiltersInput | null | undefined;
  publishedAideDecisionEtapeFilters?: AideDecisionEtapeFiltersInput | null | undefined;
  solutionRetourExperienceFilters?: SolutionRetourExperienceFiltersInput | null | undefined;
}>;


export type GetAideDecisionEtapesQuery = { aideDecisionEtapes: Array<{ documentId: string, nom: string, description: string | null, slug: string, question_suivante: string | null, image: { url: string, formats: unknown, caption: string | null } | null, etape_precedente: { slug: string } | null, fiches_solutions: Array<{ documentId: string, titre: string, type_solution: Enum_Fichesolution_Type_Solution | null, description_courte: string, cout_minimum: number | null, cout_maximum: number | null, cout_unite: Enum_Fichesolution_Cout_Unite | null, baisse_temperature: number | null, portee_baisse_temperature: Enum_Fichesolution_Portee_Baisse_Temperature | null, libelle_avantage_solution: string | null, delai_travaux_minimum: number | null, delai_travaux_maximum: number | null, types_espace: unknown, slug: string, aides_territoires_mots_cles: string | null, solution_retour_experiences: Array<{ retour_experience: { documentId: string, titre: string, climat_actuel: Enum_Retourexperience_Climat_Actuel | null, climat_futur: Enum_Retourexperience_Climat_Futur | null, slug: string, types_espaces: unknown, region: { code: string } | null, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null } | null>, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null>, etapes_suivantes: Array<{ documentId: string, nom: string, description: string | null, slug: string, image: { url: string, formats: unknown, caption: string | null } | null } | null> } | null> };

export type GetAideDecisionEtapeHistoryQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  slug?: string | null | undefined;
}>;


export type GetAideDecisionEtapeHistoryQuery = { aideDecisionEtapes: Array<{ documentId: string, nom: string, slug: string, image: { url: string, formats: unknown, caption: string | null } | null, etape_precedente: { nom: string, slug: string, image: { url: string, formats: unknown, caption: string | null } | null, etape_precedente: { nom: string, slug: string, image: { url: string, formats: unknown, caption: string | null } | null, etape_precedente: { nom: string, slug: string, image: { url: string, formats: unknown, caption: string | null } | null } | null } | null } | null } | null> };

export type GetAllChartesQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  retourExperienceFilters?: RetourExperienceFiltersInput | null | undefined;
}>;


export type GetAllChartesQuery = { chartes: Array<{ documentId: string, nom_collectivite: string | null, annee_signature: string, departement: { code: string, nom: string | null }, retour_experiences: Array<{ slug: string, titre: string } | null> } | null> };

export type GetFichesDiagnosticCompleteQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  filters?: FicheDiagnosticFiltersInput | null | undefined;
  publishedFicheDiagnosticFilters?: FicheDiagnosticFiltersInput | null | undefined;
  lienRexDiagnosticFilters?: LienRexDiagnosticFiltersInput | null | undefined;
}>;


export type GetFichesDiagnosticCompleteQuery = { ficheDiagnostics: Array<{ description: string, materiel: string | null, besoin: string | null, indicateurs: string | null, explication_source: string | null, avantage_description: string, vigilance_description: string, en_savoir_plus_description: string | null, partenaire: string | null, updatedAt: string | null, publishedAt: string | null, documentId: string, titre: string, description_courte: string, delai_min: number | null, delai_max: number | null, cout_min: number | null, cout_max: number | null, methode: Enum_Fichediagnostic_Methode | null, nom_scientifique: string | null, slug: string, echelle_thermique: unknown, type_livrables: string | null, etapes_mise_en_oeuvre: Array<{ titre: string, description: string } | null> | null, fiches_diagnostics_associees: Array<{ documentId: string, titre: string, description_courte: string, delai_min: number | null, delai_max: number | null, cout_min: number | null, cout_max: number | null, methode: Enum_Fichediagnostic_Methode | null, nom_scientifique: string | null, slug: string, echelle_thermique: unknown, type_livrables: string | null, image_icone: { url: string, formats: unknown, caption: string | null } | null, objectifs: Array<{ description: string } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, retour_experience_diagnostic: { documentId: string, titre: string, lieu: string, description: string, slug: string, image_principale: { url: string, formats: unknown, caption: string | null } | null, contacts: Array<{ id: string, label: string | null, email: string | null, telephone: string | null, site_internet: string | null, type_de_contact: Enum_Componentretourexperiencecontact_Type_De_Contact | null, sous_type_de_contact: Enum_Componentretourexperiencecontact_Sous_Type_De_Contact | null, nom: string | null } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, fiche_diagnostic: { documentId: string, nom_scientifique: string | null, image_icone: { url: string, formats: unknown, caption: string | null } | null } | null } | null> } | null } | null> } | null>, image_icone: { url: string, formats: unknown, caption: string | null } | null, objectifs: Array<{ description: string } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, retour_experience_diagnostic: { documentId: string, titre: string, lieu: string, description: string, slug: string, image_principale: { url: string, formats: unknown, caption: string | null } | null, contacts: Array<{ id: string, label: string | null, email: string | null, telephone: string | null, site_internet: string | null, type_de_contact: Enum_Componentretourexperiencecontact_Type_De_Contact | null, sous_type_de_contact: Enum_Componentretourexperiencecontact_Sous_Type_De_Contact | null, nom: string | null } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, fiche_diagnostic: { documentId: string, nom_scientifique: string | null, image_icone: { url: string, formats: unknown, caption: string | null } | null } | null } | null> } | null } | null> } | null> };

export type GetFichesDiagnosticCardQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  sort?: Array<string | null | undefined> | string | null | undefined;
  lienRexDiagnosticFilters?: LienRexDiagnosticFiltersInput | null | undefined;
}>;


export type GetFichesDiagnosticCardQuery = { ficheDiagnostics: Array<{ documentId: string, titre: string, description_courte: string, delai_min: number | null, delai_max: number | null, cout_min: number | null, cout_max: number | null, methode: Enum_Fichediagnostic_Methode | null, nom_scientifique: string | null, slug: string, echelle_thermique: unknown, type_livrables: string | null, image_icone: { url: string, formats: unknown, caption: string | null } | null, objectifs: Array<{ description: string } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, retour_experience_diagnostic: { documentId: string, titre: string, lieu: string, description: string, slug: string, image_principale: { url: string, formats: unknown, caption: string | null } | null, contacts: Array<{ id: string, label: string | null, email: string | null, telephone: string | null, site_internet: string | null, type_de_contact: Enum_Componentretourexperiencecontact_Type_De_Contact | null, sous_type_de_contact: Enum_Componentretourexperiencecontact_Sous_Type_De_Contact | null, nom: string | null } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, fiche_diagnostic: { documentId: string, nom_scientifique: string | null, image_icone: { url: string, formats: unknown, caption: string | null } | null } | null } | null> } | null } | null> } | null> };

export type GetFichesSolutionsCompleteQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  filters?: FicheSolutionFiltersInput | null | undefined;
  publishedFicheSolutionFilters?: FicheSolutionFiltersInput | null | undefined;
  solutionRetourExperienceFilters?: SolutionRetourExperienceFiltersInput | null | undefined;
}>;


export type GetFichesSolutionsCompleteQuery = { ficheSolutions: Array<{ description: string, description_estimation: string | null, en_savoir_plus: string | null, contexte_titre: string, contexte_description: string, rafraichissement_attendu_description: string | null, credits: string | null, cout_minimum_entretien: number | null, cout_maximum_entretien: number | null, cout_entretien_unite: Enum_Fichesolution_Cout_Entretien_Unite | null, cout_entretien_description: string | null, point_vigilance: string | null, updatedAt: string | null, publishedAt: string | null, documentId: string, titre: string, type_solution: Enum_Fichesolution_Type_Solution | null, description_courte: string, cout_minimum: number | null, cout_maximum: number | null, cout_unite: Enum_Fichesolution_Cout_Unite | null, baisse_temperature: number | null, portee_baisse_temperature: Enum_Fichesolution_Portee_Baisse_Temperature | null, libelle_avantage_solution: string | null, delai_travaux_minimum: number | null, delai_travaux_maximum: number | null, types_espace: unknown, slug: string, aides_territoires_mots_cles: string | null, cobenefices: Array<{ documentId: string, icone: Enum_Cobenefice_Icone | null, description: string } | null>, solution_retour_experiences: Array<{ retour_experience: { documentId: string, titre: string, climat_actuel: Enum_Retourexperience_Climat_Actuel | null, climat_futur: Enum_Retourexperience_Climat_Futur | null, slug: string, types_espaces: unknown, region: { code: string } | null, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null } | null>, fiches_solutions_complementaires: Array<{ documentId: string, titre: string, type_solution: Enum_Fichesolution_Type_Solution | null, description_courte: string, cout_minimum: number | null, cout_maximum: number | null, cout_unite: Enum_Fichesolution_Cout_Unite | null, baisse_temperature: number | null, portee_baisse_temperature: Enum_Fichesolution_Portee_Baisse_Temperature | null, libelle_avantage_solution: string | null, delai_travaux_minimum: number | null, delai_travaux_maximum: number | null, types_espace: unknown, slug: string, aides_territoires_mots_cles: string | null, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null>, materiaux: Array<{ documentId: string, titre: string, description: string, cout_maximum_fourniture: number | null, cout_minimum_fourniture: number | null, cout_minimum_entretien: number | null, cout_maximum_entretien: number | null, cout_unite: Enum_Materiau_Cout_Unite, image: { url: string, formats: unknown, caption: string | null } | null } | null>, etapes_diagnostic: Array<{ id: string, titre: string, description: string } | null> | null, etapes_mise_en_oeuvre: Array<{ id: string, titre: string, description: string } | null> | null, etapes_entretien: Array<{ id: string, titre: string, description: string } | null> | null, oups: Array<{ id: string, description: string, titre: string, solutions_reparatrices: Array<{ documentId: string, titre: string, type_solution: Enum_Fichesolution_Type_Solution | null, description_courte: string, cout_minimum: number | null, cout_maximum: number | null, cout_unite: Enum_Fichesolution_Cout_Unite | null, baisse_temperature: number | null, portee_baisse_temperature: Enum_Fichesolution_Portee_Baisse_Temperature | null, libelle_avantage_solution: string | null, delai_travaux_minimum: number | null, delai_travaux_maximum: number | null, types_espace: unknown, slug: string, aides_territoires_mots_cles: string | null, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null> } | null> | null, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null> };

export type GetFichesSolutionsCardQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  filters?: FicheSolutionFiltersInput | null | undefined;
  sort?: Array<string | null | undefined> | string | null | undefined;
}>;


export type GetFichesSolutionsCardQuery = { ficheSolutions: Array<{ documentId: string, titre: string, type_solution: Enum_Fichesolution_Type_Solution | null, description_courte: string, cout_minimum: number | null, cout_maximum: number | null, cout_unite: Enum_Fichesolution_Cout_Unite | null, baisse_temperature: number | null, portee_baisse_temperature: Enum_Fichesolution_Portee_Baisse_Temperature | null, libelle_avantage_solution: string | null, delai_travaux_minimum: number | null, delai_travaux_maximum: number | null, types_espace: unknown, slug: string, aides_territoires_mots_cles: string | null, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null> };

export type GetFichesSolutionsCardWithCobeneficesQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  sort?: Array<string | null | undefined> | string | null | undefined;
}>;


export type GetFichesSolutionsCardWithCobeneficesQuery = { ficheSolutions: Array<{ documentId: string, titre: string, type_solution: Enum_Fichesolution_Type_Solution | null, description_courte: string, cout_minimum: number | null, cout_maximum: number | null, cout_unite: Enum_Fichesolution_Cout_Unite | null, baisse_temperature: number | null, portee_baisse_temperature: Enum_Fichesolution_Portee_Baisse_Temperature | null, libelle_avantage_solution: string | null, delai_travaux_minimum: number | null, delai_travaux_maximum: number | null, types_espace: unknown, slug: string, aides_territoires_mots_cles: string | null, cobenefices: Array<{ documentId: string, icone: Enum_Cobenefice_Icone | null, description: string } | null>, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null> };

export type GetRetoursExperienceDiagStoryQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  slugs?: Array<string | null | undefined> | string | null | undefined;
}>;


export type GetRetoursExperienceDiagStoryQuery = { retourExperienceDiagnostics: Array<{ documentId: string, titre: string, lieu: string, slug: string, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null> };

export type GetRetoursExperienceDiagListQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  sort?: Array<string | null | undefined> | string | null | undefined;
}>;


export type GetRetoursExperienceDiagListQuery = { retourExperienceDiagnostics: Array<{ documentId: string, titre: string, lieu: string, slug: string, image_principale: { url: string, formats: unknown, caption: string | null } | null, lien_rex_diagnostics: Array<{ documentId: string, description: string | null, fiche_diagnostic: { documentId: string, titre: string, nom_scientifique: string | null, image_icone: { url: string, formats: unknown, caption: string | null } | null } | null } | null> } | null> };

export type GetRetoursExperienceDiagListWithContactsQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  sort?: Array<string | null | undefined> | string | null | undefined;
}>;


export type GetRetoursExperienceDiagListWithContactsQuery = { retourExperienceDiagnostics: Array<{ documentId: string, titre: string, lieu: string, description: string, slug: string, image_principale: { url: string, formats: unknown, caption: string | null } | null, contacts: Array<{ id: string, label: string | null, email: string | null, telephone: string | null, site_internet: string | null, type_de_contact: Enum_Componentretourexperiencecontact_Type_De_Contact | null, sous_type_de_contact: Enum_Componentretourexperiencecontact_Sous_Type_De_Contact | null, nom: string | null } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, fiche_diagnostic: { documentId: string, nom_scientifique: string | null, image_icone: { url: string, formats: unknown, caption: string | null } | null } | null } | null> } | null> };

export type GetRetoursExperienceDiagCompleteQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  slug?: string | null | undefined;
  publishedRetourExperienceDiagnosticFilters?: RetourExperienceDiagnosticFiltersInput | null | undefined;
}>;


export type GetRetoursExperienceDiagCompleteQuery = { retourExperienceDiagnostics: Array<{ documentId: string, publishedAt: string | null, updatedAt: string | null, titre: string, lieu: string, description: string, slug: string, collectivite_info: string | null, climat_actuel: string | null, climat_futur: string | null, annee_realisation: string | null, cout_description: string | null, financements: string | null, besoin: string | null, resultats: string | null, points_vigilance: string | null, apres: string | null, credits: string | null, image_principale: { url: string, formats: unknown, caption: string | null } | null, citations: { auteur: string, texte: string } | null, resultats_images: Array<{ caption: string | null, image: { url: string, formats: unknown, caption: string | null } } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, description: string | null, fiche_diagnostic: { documentId: string, titre: string, nom_scientifique: string | null, echelle_thermique: unknown, delai_min: number | null, delai_max: number | null, cout_min: number | null, cout_max: number | null, slug: string, image_icone: { url: string, formats: unknown, caption: string | null } | null } | null } | null>, contacts: Array<{ id: string, label: string | null, email: string | null, telephone: string | null, site_internet: string | null, type_de_contact: Enum_Componentretourexperiencecontact_Type_De_Contact | null, sous_type_de_contact: Enum_Componentretourexperiencecontact_Sous_Type_De_Contact | null, nom: string | null } | null> | null, guide_pdf: { url: string, formats: unknown, caption: string | null } | null, retour_experience_diagnostics: Array<{ documentId: string, titre: string, lieu: string, description: string, slug: string, image_principale: { url: string, formats: unknown, caption: string | null } | null, contacts: Array<{ id: string, label: string | null, email: string | null, telephone: string | null, site_internet: string | null, type_de_contact: Enum_Componentretourexperiencecontact_Type_De_Contact | null, sous_type_de_contact: Enum_Componentretourexperiencecontact_Sous_Type_De_Contact | null, nom: string | null } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, fiche_diagnostic: { documentId: string, nom_scientifique: string | null, image_icone: { url: string, formats: unknown, caption: string | null } | null } | null } | null> } | null> } | null> };

export type GetRetoursExperienceCompleteQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  filters?: RetourExperienceFiltersInput | null | undefined;
  publishedRetourExperienceFilters?: RetourExperienceFiltersInput | null | undefined;
  solutionRetourExperienceFilters?: SolutionRetourExperienceFiltersInput | null | undefined;
}>;


export type GetRetoursExperienceCompleteQuery = { retourExperiences: Array<{ documentId: string, publishedAt: string | null, updatedAt: string | null, titre: string, description: string, slug: string, types_espaces: unknown, financement: string | null, difficultes: string | null, partenaires: string | null, ressources: string | null, credits: string | null, types_solutions: unknown, echelle: string | null, temporalite: Enum_Retourexperience_Temporalite | null, climat_actuel: Enum_Retourexperience_Climat_Actuel | null, climat_futur: Enum_Retourexperience_Climat_Futur | null, cout: string | null, porteur: string | null, contact: string | null, region: { code: string } | null, image_principale: { url: string, formats: unknown, caption: string | null } | null, citations: { auteur: string, texte: string } | null, situation_avant: { description: string, image: { url: string, formats: unknown, caption: string | null } | null } | null, situation_apres: { description: string, image: { url: string, formats: unknown, caption: string | null } | null } | null, solution_retour_experiences: Array<{ documentId: string, titre: string, description: string | null, image: { url: string, formats: unknown, caption: string | null } | null, fiche_solution: { documentId: string, titre: string, type_solution: Enum_Fichesolution_Type_Solution | null, description_courte: string, slug: string, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null } | null>, calendrier: Array<{ id: string, titre: string, date: string, description: string | null } | null> | null, odds: Array<{ numero: number, description: string } | null>, retour_experiences: Array<{ documentId: string, titre: string, climat_actuel: Enum_Retourexperience_Climat_Actuel | null, climat_futur: Enum_Retourexperience_Climat_Futur | null, slug: string, types_espaces: unknown, region: { code: string } | null, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null> } | null> };

export type GetRetoursExperienceListQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  sort?: Array<string | null | undefined> | string | null | undefined;
}>;


export type GetRetoursExperienceListQuery = { retourExperiences: Array<{ temporalite: Enum_Retourexperience_Temporalite | null, cout_euro: number | null, documentId: string, titre: string, climat_actuel: Enum_Retourexperience_Climat_Actuel | null, climat_futur: Enum_Retourexperience_Climat_Futur | null, slug: string, types_espaces: unknown, region: { code: string } | null, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null> };

export type GetSearchableRetoursExperienceQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  sort?: Array<string | null | undefined> | string | null | undefined;
}>;


export type GetSearchableRetoursExperienceQuery = { retourExperiences: Array<{ documentId: string, titre: string, climat_actuel: Enum_Retourexperience_Climat_Actuel | null, climat_futur: Enum_Retourexperience_Climat_Futur | null, slug: string, types_espaces: unknown, solution_retour_experiences: Array<{ documentId: string, titre: string, description: string | null, image: { url: string, formats: unknown, caption: string | null } | null, fiche_solution: { documentId: string, titre: string, description_courte: string, types_espace: unknown, type_solution: Enum_Fichesolution_Type_Solution | null, aides_territoires_mots_cles: string | null } | null } | null>, region: { code: string } | null, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null> };

export type GetRetoursExperienceAquagirQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  sort?: Array<string | null | undefined> | string | null | undefined;
}>;


export type GetRetoursExperienceAquagirQuery = { retourExperiences: Array<{ documentId: string, titre: string, description: string, slug: string, location: unknown, partenaires: string | null, credits: string | null, publishedAt: string | null, citations: { auteur: string, texte: string } | null, situation_avant: { description: string } | null, situation_apres: { description: string } | null, solution_retour_experiences: Array<{ documentId: string, titre: string, description: string | null } | null>, image_principale: { url: string, formats: unknown, caption: string | null } | null } | null> };

export type GetRetoursExperienceWithContactsQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
  filters?: RetourExperienceFiltersInput | null | undefined;
  sort?: Array<string | null | undefined> | string | null | undefined;
}>;


export type GetRetoursExperienceWithContactsQuery = { retourExperiences: Array<{ documentId: string, titre: string, slug: string, cout: string | null, cout_euro: number | null, location: unknown, types_espaces: unknown, contacts: Array<{ id: string, label: string | null, email: string | null, telephone: string | null, site_internet: string | null, type_de_contact: Enum_Componentretourexperiencecontact_Type_De_Contact | null, sous_type_de_contact: Enum_Componentretourexperiencecontact_Sous_Type_De_Contact | null } | null> | null, region: { code: string } | null } | null> };

export type ImageInfoFragment = { url: string, formats: unknown, caption: string | null };

export type FicheSolutionCardInfoFragment = { documentId: string, titre: string, type_solution: Enum_Fichesolution_Type_Solution | null, description_courte: string, cout_minimum: number | null, cout_maximum: number | null, cout_unite: Enum_Fichesolution_Cout_Unite | null, baisse_temperature: number | null, portee_baisse_temperature: Enum_Fichesolution_Portee_Baisse_Temperature | null, libelle_avantage_solution: string | null, delai_travaux_minimum: number | null, delai_travaux_maximum: number | null, types_espace: unknown, slug: string, aides_territoires_mots_cles: string | null, image_principale: { url: string, formats: unknown, caption: string | null } | null };

export type FicheSolutionSmallCardInfoFragment = { documentId: string, titre: string, type_solution: Enum_Fichesolution_Type_Solution | null, description_courte: string, slug: string, image_principale: { url: string, formats: unknown, caption: string | null } | null };

export type RetourExperienceCardInfoFragment = { documentId: string, titre: string, climat_actuel: Enum_Retourexperience_Climat_Actuel | null, climat_futur: Enum_Retourexperience_Climat_Futur | null, slug: string, types_espaces: unknown, region: { code: string } | null, image_principale: { url: string, formats: unknown, caption: string | null } | null };

export type ContactInfoFragment = { id: string, label: string | null, email: string | null, telephone: string | null, site_internet: string | null, type_de_contact: Enum_Componentretourexperiencecontact_Type_De_Contact | null, sous_type_de_contact: Enum_Componentretourexperiencecontact_Sous_Type_De_Contact | null, nom: string | null };

export type RetourExperienceDiagnosticCardInfoFragment = { documentId: string, titre: string, lieu: string, description: string, slug: string, image_principale: { url: string, formats: unknown, caption: string | null } | null, contacts: Array<{ id: string, label: string | null, email: string | null, telephone: string | null, site_internet: string | null, type_de_contact: Enum_Componentretourexperiencecontact_Type_De_Contact | null, sous_type_de_contact: Enum_Componentretourexperiencecontact_Sous_Type_De_Contact | null, nom: string | null } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, fiche_diagnostic: { documentId: string, nom_scientifique: string | null, image_icone: { url: string, formats: unknown, caption: string | null } | null } | null } | null> };

export type FicheDiagnosticCardInfoFragment = { documentId: string, titre: string, description_courte: string, delai_min: number | null, delai_max: number | null, cout_min: number | null, cout_max: number | null, methode: Enum_Fichediagnostic_Methode | null, nom_scientifique: string | null, slug: string, echelle_thermique: unknown, type_livrables: string | null, image_icone: { url: string, formats: unknown, caption: string | null } | null, objectifs: Array<{ description: string } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, retour_experience_diagnostic: { documentId: string, titre: string, lieu: string, description: string, slug: string, image_principale: { url: string, formats: unknown, caption: string | null } | null, contacts: Array<{ id: string, label: string | null, email: string | null, telephone: string | null, site_internet: string | null, type_de_contact: Enum_Componentretourexperiencecontact_Type_De_Contact | null, sous_type_de_contact: Enum_Componentretourexperiencecontact_Sous_Type_De_Contact | null, nom: string | null } | null> | null, lien_rex_diagnostics: Array<{ documentId: string, fiche_diagnostic: { documentId: string, nom_scientifique: string | null, image_icone: { url: string, formats: unknown, caption: string | null } | null } | null } | null> } | null } | null> };

export type GetAllWebinairesQueryVariables = Exact<{
  status?: PublicationStatus | null | undefined;
}>;


export type GetAllWebinairesQuery = { webinaires: Array<{ documentId: string, titre: string | null, description: string | null, lien_inscription: string | null, jour_evenement: string | null, heure_debut: string | null, heure_fin: string | null, lien_replay: string | null, lien_btn_secondaire: string | null, label_btn_secondaire: string | null } | null> };

export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}
export const ImageInfoFragmentDoc = new TypedDocumentString(`
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
    `, {"fragmentName":"ImageInfo"}) as unknown as TypedDocumentString<ImageInfoFragment, unknown>;
export const FicheSolutionCardInfoFragmentDoc = new TypedDocumentString(`
    fragment FicheSolutionCardInfo on FicheSolution {
  documentId
  titre
  type_solution
  description_courte
  image_principale {
    ...ImageInfo
  }
  cout_minimum
  cout_maximum
  cout_unite
  baisse_temperature
  portee_baisse_temperature
  libelle_avantage_solution
  delai_travaux_minimum
  delai_travaux_maximum
  types_espace
  slug
  aides_territoires_mots_cles
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}`, {"fragmentName":"FicheSolutionCardInfo"}) as unknown as TypedDocumentString<FicheSolutionCardInfoFragment, unknown>;
export const FicheSolutionSmallCardInfoFragmentDoc = new TypedDocumentString(`
    fragment FicheSolutionSmallCardInfo on FicheSolution {
  documentId
  titre
  image_principale {
    ...ImageInfo
  }
  type_solution
  description_courte
  slug
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}`, {"fragmentName":"FicheSolutionSmallCardInfo"}) as unknown as TypedDocumentString<FicheSolutionSmallCardInfoFragment, unknown>;
export const RetourExperienceCardInfoFragmentDoc = new TypedDocumentString(`
    fragment RetourExperienceCardInfo on RetourExperience {
  documentId
  titre
  climat_actuel
  climat_futur
  slug
  types_espaces
  region {
    code
  }
  image_principale {
    ...ImageInfo
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}`, {"fragmentName":"RetourExperienceCardInfo"}) as unknown as TypedDocumentString<RetourExperienceCardInfoFragment, unknown>;
export const ContactInfoFragmentDoc = new TypedDocumentString(`
    fragment ContactInfo on ComponentRetourExperienceContact {
  id
  label
  email
  telephone
  site_internet
  type_de_contact
  sous_type_de_contact
  nom
}
    `, {"fragmentName":"ContactInfo"}) as unknown as TypedDocumentString<ContactInfoFragment, unknown>;
export const RetourExperienceDiagnosticCardInfoFragmentDoc = new TypedDocumentString(`
    fragment RetourExperienceDiagnosticCardInfo on RetourExperienceDiagnostic {
  documentId
  titre
  lieu
  description
  slug
  image_principale {
    ...ImageInfo
  }
  contacts {
    ...ContactInfo
  }
  lien_rex_diagnostics {
    documentId
    fiche_diagnostic {
      documentId
      nom_scientifique
      image_icone {
        ...ImageInfo
      }
    }
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment ContactInfo on ComponentRetourExperienceContact {
  id
  label
  email
  telephone
  site_internet
  type_de_contact
  sous_type_de_contact
  nom
}`, {"fragmentName":"RetourExperienceDiagnosticCardInfo"}) as unknown as TypedDocumentString<RetourExperienceDiagnosticCardInfoFragment, unknown>;
export const FicheDiagnosticCardInfoFragmentDoc = new TypedDocumentString(`
    fragment FicheDiagnosticCardInfo on FicheDiagnostic {
  documentId
  titre
  description_courte
  delai_min
  delai_max
  cout_min
  cout_max
  image_icone {
    ...ImageInfo
  }
  methode
  nom_scientifique
  slug
  echelle_thermique
  objectifs {
    description
  }
  type_livrables
  lien_rex_diagnostics(filters: $lienRexDiagnosticFilters) {
    documentId
    retour_experience_diagnostic {
      ...RetourExperienceDiagnosticCardInfo
    }
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment ContactInfo on ComponentRetourExperienceContact {
  id
  label
  email
  telephone
  site_internet
  type_de_contact
  sous_type_de_contact
  nom
}
fragment RetourExperienceDiagnosticCardInfo on RetourExperienceDiagnostic {
  documentId
  titre
  lieu
  description
  slug
  image_principale {
    ...ImageInfo
  }
  contacts {
    ...ContactInfo
  }
  lien_rex_diagnostics {
    documentId
    fiche_diagnostic {
      documentId
      nom_scientifique
      image_icone {
        ...ImageInfo
      }
    }
  }
}`, {"fragmentName":"FicheDiagnosticCardInfo"}) as unknown as TypedDocumentString<FicheDiagnosticCardInfoFragment, unknown>;
export const GetAideDecisionEtapesDocument = new TypedDocumentString(`
    query GetAideDecisionEtapes($status: PublicationStatus, $filters: AideDecisionEtapeFiltersInput, $sort: [String], $publishedFicheSolutionFilters: FicheSolutionFiltersInput, $publishedAideDecisionEtapeFilters: AideDecisionEtapeFiltersInput, $solutionRetourExperienceFilters: SolutionRetourExperienceFiltersInput) {
  aideDecisionEtapes(status: $status, filters: $filters, sort: $sort) {
    documentId
    nom
    description
    slug
    image {
      ...ImageInfo
    }
    question_suivante
    etape_precedente {
      slug
    }
    fiches_solutions(filters: $publishedFicheSolutionFilters) {
      ...FicheSolutionCardInfo
      solution_retour_experiences(filters: $solutionRetourExperienceFilters) {
        retour_experience {
          ...RetourExperienceCardInfo
        }
      }
    }
    etapes_suivantes(filters: $publishedAideDecisionEtapeFilters) {
      documentId
      nom
      description
      slug
      image {
        ...ImageInfo
      }
    }
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment FicheSolutionCardInfo on FicheSolution {
  documentId
  titre
  type_solution
  description_courte
  image_principale {
    ...ImageInfo
  }
  cout_minimum
  cout_maximum
  cout_unite
  baisse_temperature
  portee_baisse_temperature
  libelle_avantage_solution
  delai_travaux_minimum
  delai_travaux_maximum
  types_espace
  slug
  aides_territoires_mots_cles
}
fragment RetourExperienceCardInfo on RetourExperience {
  documentId
  titre
  climat_actuel
  climat_futur
  slug
  types_espaces
  region {
    code
  }
  image_principale {
    ...ImageInfo
  }
}`) as unknown as TypedDocumentString<GetAideDecisionEtapesQuery, GetAideDecisionEtapesQueryVariables>;
export const GetAideDecisionEtapeHistoryDocument = new TypedDocumentString(`
    query GetAideDecisionEtapeHistory($status: PublicationStatus, $slug: String) {
  aideDecisionEtapes(status: $status, filters: { slug: { eq: $slug } }) {
    documentId
    nom
    slug
    image {
      ...ImageInfo
    }
    etape_precedente {
      nom
      slug
      image {
        ...ImageInfo
      }
      etape_precedente {
        nom
        slug
        image {
          ...ImageInfo
        }
        etape_precedente {
          nom
          slug
          image {
            ...ImageInfo
          }
        }
      }
    }
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}`) as unknown as TypedDocumentString<GetAideDecisionEtapeHistoryQuery, GetAideDecisionEtapeHistoryQueryVariables>;
export const GetAllChartesDocument = new TypedDocumentString(`
    query GetAllChartes($status: PublicationStatus, $retourExperienceFilters: RetourExperienceFiltersInput) {
  chartes(status: $status) {
    documentId
    nom_collectivite
    annee_signature
    departement {
      code
      nom
    }
    retour_experiences(filters: $retourExperienceFilters) {
      slug
      titre
    }
  }
}
    `) as unknown as TypedDocumentString<GetAllChartesQuery, GetAllChartesQueryVariables>;
export const GetFichesDiagnosticCompleteDocument = new TypedDocumentString(`
    query GetFichesDiagnosticComplete($status: PublicationStatus, $filters: FicheDiagnosticFiltersInput, $publishedFicheDiagnosticFilters: FicheDiagnosticFiltersInput, $lienRexDiagnosticFilters: LienRexDiagnosticFiltersInput) {
  ficheDiagnostics(status: $status, filters: $filters) {
    ...FicheDiagnosticCardInfo
    description
    etapes_mise_en_oeuvre {
      titre
      description
    }
    fiches_diagnostics_associees(filters: $publishedFicheDiagnosticFilters) {
      ...FicheDiagnosticCardInfo
    }
    materiel
    besoin
    indicateurs
    explication_source
    avantage_description
    vigilance_description
    en_savoir_plus_description
    partenaire
    updatedAt
    publishedAt
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment ContactInfo on ComponentRetourExperienceContact {
  id
  label
  email
  telephone
  site_internet
  type_de_contact
  sous_type_de_contact
  nom
}
fragment RetourExperienceDiagnosticCardInfo on RetourExperienceDiagnostic {
  documentId
  titre
  lieu
  description
  slug
  image_principale {
    ...ImageInfo
  }
  contacts {
    ...ContactInfo
  }
  lien_rex_diagnostics {
    documentId
    fiche_diagnostic {
      documentId
      nom_scientifique
      image_icone {
        ...ImageInfo
      }
    }
  }
}
fragment FicheDiagnosticCardInfo on FicheDiagnostic {
  documentId
  titre
  description_courte
  delai_min
  delai_max
  cout_min
  cout_max
  image_icone {
    ...ImageInfo
  }
  methode
  nom_scientifique
  slug
  echelle_thermique
  objectifs {
    description
  }
  type_livrables
  lien_rex_diagnostics(filters: $lienRexDiagnosticFilters) {
    documentId
    retour_experience_diagnostic {
      ...RetourExperienceDiagnosticCardInfo
    }
  }
}`) as unknown as TypedDocumentString<GetFichesDiagnosticCompleteQuery, GetFichesDiagnosticCompleteQueryVariables>;
export const GetFichesDiagnosticCardDocument = new TypedDocumentString(`
    query GetFichesDiagnosticCard($status: PublicationStatus, $sort: [String], $lienRexDiagnosticFilters: LienRexDiagnosticFiltersInput) {
  ficheDiagnostics(status: $status, sort: $sort) {
    ...FicheDiagnosticCardInfo
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment ContactInfo on ComponentRetourExperienceContact {
  id
  label
  email
  telephone
  site_internet
  type_de_contact
  sous_type_de_contact
  nom
}
fragment RetourExperienceDiagnosticCardInfo on RetourExperienceDiagnostic {
  documentId
  titre
  lieu
  description
  slug
  image_principale {
    ...ImageInfo
  }
  contacts {
    ...ContactInfo
  }
  lien_rex_diagnostics {
    documentId
    fiche_diagnostic {
      documentId
      nom_scientifique
      image_icone {
        ...ImageInfo
      }
    }
  }
}
fragment FicheDiagnosticCardInfo on FicheDiagnostic {
  documentId
  titre
  description_courte
  delai_min
  delai_max
  cout_min
  cout_max
  image_icone {
    ...ImageInfo
  }
  methode
  nom_scientifique
  slug
  echelle_thermique
  objectifs {
    description
  }
  type_livrables
  lien_rex_diagnostics(filters: $lienRexDiagnosticFilters) {
    documentId
    retour_experience_diagnostic {
      ...RetourExperienceDiagnosticCardInfo
    }
  }
}`) as unknown as TypedDocumentString<GetFichesDiagnosticCardQuery, GetFichesDiagnosticCardQueryVariables>;
export const GetFichesSolutionsCompleteDocument = new TypedDocumentString(`
    query GetFichesSolutionsComplete($status: PublicationStatus, $filters: FicheSolutionFiltersInput, $publishedFicheSolutionFilters: FicheSolutionFiltersInput, $solutionRetourExperienceFilters: SolutionRetourExperienceFiltersInput) {
  ficheSolutions(status: $status, filters: $filters) {
    ...FicheSolutionCardInfo
    description
    description_estimation
    en_savoir_plus
    cobenefices {
      documentId
      icone
      description
    }
    contexte_titre
    contexte_description
    rafraichissement_attendu_description
    solution_retour_experiences(filters: $solutionRetourExperienceFilters) {
      retour_experience {
        ...RetourExperienceCardInfo
      }
    }
    fiches_solutions_complementaires(filters: $publishedFicheSolutionFilters) {
      ...FicheSolutionCardInfo
    }
    credits
    materiaux {
      documentId
      titre
      image {
        ...ImageInfo
      }
      description
      cout_maximum_fourniture
      cout_minimum_fourniture
      cout_minimum_entretien
      cout_maximum_entretien
      cout_unite
    }
    cout_minimum_entretien
    cout_maximum_entretien
    cout_entretien_unite
    cout_entretien_description
    etapes_diagnostic {
      id
      titre
      description
    }
    etapes_mise_en_oeuvre {
      id
      titre
      description
    }
    etapes_entretien {
      id
      titre
      description
    }
    point_vigilance
    oups {
      id
      description
      titre
      solutions_reparatrices(filters: $publishedFicheSolutionFilters) {
        ...FicheSolutionCardInfo
      }
    }
    updatedAt
    publishedAt
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment FicheSolutionCardInfo on FicheSolution {
  documentId
  titre
  type_solution
  description_courte
  image_principale {
    ...ImageInfo
  }
  cout_minimum
  cout_maximum
  cout_unite
  baisse_temperature
  portee_baisse_temperature
  libelle_avantage_solution
  delai_travaux_minimum
  delai_travaux_maximum
  types_espace
  slug
  aides_territoires_mots_cles
}
fragment RetourExperienceCardInfo on RetourExperience {
  documentId
  titre
  climat_actuel
  climat_futur
  slug
  types_espaces
  region {
    code
  }
  image_principale {
    ...ImageInfo
  }
}`) as unknown as TypedDocumentString<GetFichesSolutionsCompleteQuery, GetFichesSolutionsCompleteQueryVariables>;
export const GetFichesSolutionsCardDocument = new TypedDocumentString(`
    query GetFichesSolutionsCard($status: PublicationStatus, $filters: FicheSolutionFiltersInput, $sort: [String]) {
  ficheSolutions(status: $status, filters: $filters, sort: $sort) {
    ...FicheSolutionCardInfo
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment FicheSolutionCardInfo on FicheSolution {
  documentId
  titre
  type_solution
  description_courte
  image_principale {
    ...ImageInfo
  }
  cout_minimum
  cout_maximum
  cout_unite
  baisse_temperature
  portee_baisse_temperature
  libelle_avantage_solution
  delai_travaux_minimum
  delai_travaux_maximum
  types_espace
  slug
  aides_territoires_mots_cles
}`) as unknown as TypedDocumentString<GetFichesSolutionsCardQuery, GetFichesSolutionsCardQueryVariables>;
export const GetFichesSolutionsCardWithCobeneficesDocument = new TypedDocumentString(`
    query GetFichesSolutionsCardWithCobenefices($status: PublicationStatus, $sort: [String]) {
  ficheSolutions(status: $status, sort: $sort) {
    ...FicheSolutionCardInfo
    cobenefices {
      documentId
      icone
      description
    }
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment FicheSolutionCardInfo on FicheSolution {
  documentId
  titre
  type_solution
  description_courte
  image_principale {
    ...ImageInfo
  }
  cout_minimum
  cout_maximum
  cout_unite
  baisse_temperature
  portee_baisse_temperature
  libelle_avantage_solution
  delai_travaux_minimum
  delai_travaux_maximum
  types_espace
  slug
  aides_territoires_mots_cles
}`) as unknown as TypedDocumentString<GetFichesSolutionsCardWithCobeneficesQuery, GetFichesSolutionsCardWithCobeneficesQueryVariables>;
export const GetRetoursExperienceDiagStoryDocument = new TypedDocumentString(`
    query GetRetoursExperienceDiagStory($status: PublicationStatus, $slugs: [String]) {
  retourExperienceDiagnostics(status: $status, filters: { slug: { in: $slugs } }) {
    documentId
    titre
    lieu
    slug
    image_principale {
      ...ImageInfo
    }
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}`) as unknown as TypedDocumentString<GetRetoursExperienceDiagStoryQuery, GetRetoursExperienceDiagStoryQueryVariables>;
export const GetRetoursExperienceDiagListDocument = new TypedDocumentString(`
    query GetRetoursExperienceDiagList($status: PublicationStatus, $sort: [String]) {
  retourExperienceDiagnostics(status: $status, sort: $sort) {
    documentId
    titre
    lieu
    slug
    image_principale {
      ...ImageInfo
    }
    lien_rex_diagnostics {
      documentId
      description
      fiche_diagnostic {
        documentId
        titre
        nom_scientifique
        image_icone {
          ...ImageInfo
        }
      }
    }
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}`) as unknown as TypedDocumentString<GetRetoursExperienceDiagListQuery, GetRetoursExperienceDiagListQueryVariables>;
export const GetRetoursExperienceDiagListWithContactsDocument = new TypedDocumentString(`
    query GetRetoursExperienceDiagListWithContacts($status: PublicationStatus, $sort: [String]) {
  retourExperienceDiagnostics(status: $status, sort: $sort) {
    ...RetourExperienceDiagnosticCardInfo
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment ContactInfo on ComponentRetourExperienceContact {
  id
  label
  email
  telephone
  site_internet
  type_de_contact
  sous_type_de_contact
  nom
}
fragment RetourExperienceDiagnosticCardInfo on RetourExperienceDiagnostic {
  documentId
  titre
  lieu
  description
  slug
  image_principale {
    ...ImageInfo
  }
  contacts {
    ...ContactInfo
  }
  lien_rex_diagnostics {
    documentId
    fiche_diagnostic {
      documentId
      nom_scientifique
      image_icone {
        ...ImageInfo
      }
    }
  }
}`) as unknown as TypedDocumentString<GetRetoursExperienceDiagListWithContactsQuery, GetRetoursExperienceDiagListWithContactsQueryVariables>;
export const GetRetoursExperienceDiagCompleteDocument = new TypedDocumentString(`
    query GetRetoursExperienceDiagComplete($status: PublicationStatus, $slug: String, $publishedRetourExperienceDiagnosticFilters: RetourExperienceDiagnosticFiltersInput) {
  retourExperienceDiagnostics(status: $status, filters: { slug: { eq: $slug } }) {
    documentId
    publishedAt
    updatedAt
    titre
    lieu
    description
    slug
    image_principale {
      ...ImageInfo
    }
    citations {
      auteur
      texte
    }
    collectivite_info
    climat_actuel
    climat_futur
    annee_realisation
    cout_description
    financements
    besoin
    resultats
    resultats_images {
      image {
        ...ImageInfo
      }
      caption
    }
    points_vigilance
    apres
    lien_rex_diagnostics {
      documentId
      description
      fiche_diagnostic {
        documentId
        titre
        nom_scientifique
        echelle_thermique
        delai_min
        delai_max
        cout_min
        cout_max
        slug
        image_icone {
          ...ImageInfo
        }
      }
    }
    contacts {
      ...ContactInfo
    }
    credits
    guide_pdf {
      ...ImageInfo
    }
    retour_experience_diagnostics(
      filters: $publishedRetourExperienceDiagnosticFilters
    ) {
      ...RetourExperienceDiagnosticCardInfo
    }
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment ContactInfo on ComponentRetourExperienceContact {
  id
  label
  email
  telephone
  site_internet
  type_de_contact
  sous_type_de_contact
  nom
}
fragment RetourExperienceDiagnosticCardInfo on RetourExperienceDiagnostic {
  documentId
  titre
  lieu
  description
  slug
  image_principale {
    ...ImageInfo
  }
  contacts {
    ...ContactInfo
  }
  lien_rex_diagnostics {
    documentId
    fiche_diagnostic {
      documentId
      nom_scientifique
      image_icone {
        ...ImageInfo
      }
    }
  }
}`) as unknown as TypedDocumentString<GetRetoursExperienceDiagCompleteQuery, GetRetoursExperienceDiagCompleteQueryVariables>;
export const GetRetoursExperienceCompleteDocument = new TypedDocumentString(`
    query GetRetoursExperienceComplete($status: PublicationStatus, $filters: RetourExperienceFiltersInput, $publishedRetourExperienceFilters: RetourExperienceFiltersInput, $solutionRetourExperienceFilters: SolutionRetourExperienceFiltersInput) {
  retourExperiences(status: $status, filters: $filters) {
    documentId
    publishedAt
    updatedAt
    titre
    description
    slug
    types_espaces
    region {
      code
    }
    image_principale {
      ...ImageInfo
    }
    citations {
      auteur
      texte
    }
    situation_avant {
      description
      image {
        ...ImageInfo
      }
    }
    situation_apres {
      description
      image {
        ...ImageInfo
      }
    }
    solution_retour_experiences(filters: $solutionRetourExperienceFilters) {
      documentId
      titre
      description
      image {
        ...ImageInfo
      }
      fiche_solution {
        ...FicheSolutionSmallCardInfo
      }
    }
    calendrier {
      id
      titre
      date
      description
    }
    financement
    difficultes
    partenaires
    ressources
    credits
    types_solutions
    echelle
    temporalite
    climat_actuel
    climat_futur
    cout
    porteur
    contact
    odds {
      numero
      description
    }
    retour_experiences(filters: $publishedRetourExperienceFilters) {
      ...RetourExperienceCardInfo
    }
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment FicheSolutionSmallCardInfo on FicheSolution {
  documentId
  titre
  image_principale {
    ...ImageInfo
  }
  type_solution
  description_courte
  slug
}
fragment RetourExperienceCardInfo on RetourExperience {
  documentId
  titre
  climat_actuel
  climat_futur
  slug
  types_espaces
  region {
    code
  }
  image_principale {
    ...ImageInfo
  }
}`) as unknown as TypedDocumentString<GetRetoursExperienceCompleteQuery, GetRetoursExperienceCompleteQueryVariables>;
export const GetRetoursExperienceListDocument = new TypedDocumentString(`
    query GetRetoursExperienceList($status: PublicationStatus, $sort: [String]) {
  retourExperiences(status: $status, sort: $sort) {
    ...RetourExperienceCardInfo
    temporalite
    cout_euro
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment RetourExperienceCardInfo on RetourExperience {
  documentId
  titre
  climat_actuel
  climat_futur
  slug
  types_espaces
  region {
    code
  }
  image_principale {
    ...ImageInfo
  }
}`) as unknown as TypedDocumentString<GetRetoursExperienceListQuery, GetRetoursExperienceListQueryVariables>;
export const GetSearchableRetoursExperienceDocument = new TypedDocumentString(`
    query GetSearchableRetoursExperience($status: PublicationStatus, $sort: [String]) {
  retourExperiences(status: $status, sort: $sort) {
    ...RetourExperienceCardInfo
    solution_retour_experiences {
      documentId
      titre
      description
      image {
        ...ImageInfo
      }
      fiche_solution {
        documentId
        titre
        description_courte
        types_espace
        type_solution
        aides_territoires_mots_cles
      }
    }
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}
fragment RetourExperienceCardInfo on RetourExperience {
  documentId
  titre
  climat_actuel
  climat_futur
  slug
  types_espaces
  region {
    code
  }
  image_principale {
    ...ImageInfo
  }
}`) as unknown as TypedDocumentString<GetSearchableRetoursExperienceQuery, GetSearchableRetoursExperienceQueryVariables>;
export const GetRetoursExperienceAquagirDocument = new TypedDocumentString(`
    query GetRetoursExperienceAquagir($status: PublicationStatus, $sort: [String]) {
  retourExperiences(
    status: $status
    filters: { export_aquagir: { eq: true } }
    sort: $sort
  ) {
    documentId
    titre
    description
    slug
    location
    citations {
      auteur
      texte
    }
    situation_avant {
      description
    }
    situation_apres {
      description
    }
    solution_retour_experiences {
      documentId
      titre
      description
    }
    partenaires
    credits
    publishedAt
    image_principale {
      ...ImageInfo
    }
  }
}
    fragment ImageInfo on UploadFile {
  url
  formats
  caption
}`) as unknown as TypedDocumentString<GetRetoursExperienceAquagirQuery, GetRetoursExperienceAquagirQueryVariables>;
export const GetRetoursExperienceWithContactsDocument = new TypedDocumentString(`
    query GetRetoursExperienceWithContacts($status: PublicationStatus, $filters: RetourExperienceFiltersInput, $sort: [String]) {
  retourExperiences(status: $status, filters: $filters, sort: $sort) {
    documentId
    titre
    slug
    cout
    cout_euro
    location
    types_espaces
    contacts {
      id
      label
      email
      telephone
      site_internet
      type_de_contact
      sous_type_de_contact
    }
    region {
      code
    }
  }
}
    `) as unknown as TypedDocumentString<GetRetoursExperienceWithContactsQuery, GetRetoursExperienceWithContactsQueryVariables>;
export const GetAllWebinairesDocument = new TypedDocumentString(`
    query GetAllWebinaires($status: PublicationStatus) {
  webinaires(status: $status, sort: "jour_evenement:asc") {
    documentId
    titre
    description
    lien_inscription
    jour_evenement
    heure_debut
    heure_fin
    lien_replay
    lien_btn_secondaire
    label_btn_secondaire
  }
}
    `) as unknown as TypedDocumentString<GetAllWebinairesQuery, GetAllWebinairesQueryVariables>;