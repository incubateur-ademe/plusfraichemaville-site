import { graphql } from "@/src/generated/strapi/gql";

// Fragments typés (graphql-codegen) : référencés par leur nom dans les requêtes écrites avec `graphql(...)`,
// le codegen ajoute automatiquement leur définition au document généré.
// Après toute modification d'un fragment : `pnpm run strapi:codegen`.
//
// Strapi v5 : les réponses GraphQL sont « plates » (plus de `data`/`attributes`), et les content-types
// n'exposent plus d'`id` numérique, seulement `documentId`. Les composants gardent leur `id`.

export const ImageInfoFragment = graphql(`
  fragment ImageInfo on UploadFile {
    url
    formats
    caption
  }
`);

export const FicheSolutionCardInfoFragment = graphql(`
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
`);

export const FicheSolutionSmallCardInfoFragment = graphql(`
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
`);

export const RetourExperienceCardInfoFragment = graphql(`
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
`);

export const ContactInfoFragment = graphql(`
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
`);

// Utilise la variable `$lienRexDiagnosticFilters` : à déclarer dans chaque requête qui utilise ce fragment.
export const RetourExperienceDiagnosticCardInfoFragment = graphql(`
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
`);

// Utilise la variable `$lienRexDiagnosticFilters` : à déclarer dans chaque requête qui utilise ce fragment.
export const FicheDiagnosticCardInfoFragment = graphql(`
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
`);
