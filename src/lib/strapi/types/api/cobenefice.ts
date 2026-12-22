// Type dérivé de la requête des fiches solutions complètes (voir `src/lib/strapi/queries/fichesSolutionsQueries.ts`) :
// les cobénéfices ne sont récupérés qu'à travers leur fiche solution.
import type { Enum_Cobenefice_Icone } from "@/src/generated/strapi/graphql";
import type { FicheSolution } from "./fiche-solution";

export type Cobenefice = FicheSolution["cobenefices"][number];
export type CobeneficeIcone = Enum_Cobenefice_Icone;

// Valeurs de l'énumération Strapi.
export enum Icone {
  AbriterBiodiversite = "abriter_biodiversite",
  AmeliorerBienEtreSante = "ameliorer_bien_etre_sante",
  AmeliorerQualiteAir = "ameliorer_qualite_air",
  CreerLienSocial = "creer_lien_social",
  FaireEconomiesEauPotable = "faire_economies_eau_potable",
  FiltrerPollutionsPreserverQualiteEaux = "filtrer_pollutions_preserver_qualite_eaux",
  GererEauxPluviales = "gerer_eaux_pluviales",
  PrevenirRisquesInnondation = "prevenir_risques_innondation",
  ProlongeeDurabiliteEquipement = "prolongee_durabilite_equipement",
  ReduidePlaceVoitureEnVille = "reduide_place_voiture_en_ville",
  ReduireConsommationsEnergetiques = "reduire_consommations_energetiques",
  ReduireNuisancesSonores = "reduire_nuisances_sonores",
  RendreEspacesPublicsPlusAccueillants = "rendre_espaces_publics_plus_accueillants",
  RendreVillePlusLudique = "rendre_ville_plus_ludique",
  SensibiliserVivantNature = "sensibiliser_vivant_nature",
  SequestrerDuCarbone = "sequestrer_du_carbone",
}
