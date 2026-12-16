import { SelectOption } from "@/src/components/common/SelectFormField";

export const ALL_FONCTIONS_PRINCIPALES = [
  "Elu",
  "Agent de collectivité",
  "Services de l’État",
  "Ingénierie publique ou parapublique",
  "Prestataire intervenant dans les projets des collectivités",
  "Recherche",
  "Autre",
] as const;

export const fonctionPrincipaleOptions = (): SelectOption[] =>
  ALL_FONCTIONS_PRINCIPALES.map((fonction) => ({ name: fonction, value: fonction }));
