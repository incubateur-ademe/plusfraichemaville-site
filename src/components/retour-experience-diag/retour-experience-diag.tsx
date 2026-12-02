import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { RetourExperienceDiagnostic } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";
import { ImageLoader } from "../common/image-loader";
import CmsRichText from "../common/CmsRichText";
import { RetourExperienceDiagInformations } from "./retour-experience-diag-informations";
import { RetourExperienceDiagContacts } from "./retour-experience-diag-contacts";
import CustomDSFRQuote from "../common/CustomDSFRQuote";
import { RetourExperienceDiagCombinaison } from "./retour-experience-diag-combinaison";
import { RetourExperienceDiagPdf } from "./retour-experience-diag-pdf";
import { RetourExperienceDiagPrincipauxResultats } from "./retour-experience-diag-principaux-resultats";
import { PropsWithChildren } from "react";
import clsx from "clsx";
import { Separator } from "@/src/components/common/separator";
import Button from "@codegouvfr/react-dsfr/Button";
import { getFullUrl, PFMV_ROUTES } from "@/src/helpers/routes";
import { isEmpty } from "@/src/helpers/listUtils";
import { PublishInformation } from "@/src/components/common/publish-information";
import { DiagnosticBadge } from "../fiche-diagnostic/diagnostic-badge";
import { RetourExperienceDiagRealises } from "@/src/components/retour-experience-diag/retour-experience-diag-realises";

type RetourExperienceDiagProps = {
  rex: RetourExperienceDiagnostic;
  showContacts: boolean;
};

export const RetourExperienceDiag = ({ rex, showContacts }: RetourExperienceDiagProps) => {
  const {
    titre,
    description,
    citations,
    besoin,
    points_vigilance,
    apres,
    credits,
    contacts,
    lien_rex_diagnostics,
    resultats,
    resultats_images,
    updatedAt,
    slug,
  } = rex;

  return (
    <div>
      <link rel="canonical" href={getFullUrl(PFMV_ROUTES.RETOUR_EXPERIENCE_DIAGNOSTIC(slug))} />
      <div className="fr-container fr-mb-4w">
        <ImageLoader
          width={1920}
          height={415}
          className="max-h-[22rem] border-2 border-solid border-dsfr-yellow-moutarde-diagnostic object-cover"
          src={getStrapiImageUrl(rex.image_principale, STRAPI_IMAGE_KEY_SIZE.large)}
          alt=""
          unoptimized
        />
      </div>
      <section className="fr-container fr-mb-7w">
        <div className="mb-4 flex items-center gap-2 text-sm uppercase">
          <DiagnosticBadge className="mb-0" />
          <span className="text-dsfr-text-mention-grey">réalisé par une collectivité</span>
        </div>
        <h1 className="fr-h1 mb-3">{titre}</h1>
        <PublishInformation updatedAt={updatedAt} />
        <CmsRichText label={description} className="fr-mt-2w fr-text--lg" />
      </section>
      <section className="fr-container">
        <RetourExperienceDiagInformations rex={rex} />
        <div className={clsx("fr-mt-7w", !isEmpty(citations) && "grid gap-6 md:grid-cols-2")}>
          <div>
            <h2 className="fr-h2">Besoin</h2>
            <CmsRichText label={besoin} />
          </div>
          {citations && citations.length > 0 && (
            <CustomDSFRQuote key={citations[0].auteur} citation={citations[0]} className="mb-11" />
          )}
        </div>
      </section>
      {lien_rex_diagnostics?.some((lien) => !!lien.fiche_diagnostic) && (
        <section className="fr-p-7w bg-dsfr-background-alt-yellow-tournesol">
          <RetourExperienceDiagRealises lienRexDiagnostics={lien_rex_diagnostics} />
        </section>
      )}
      <section className="fr-container fr-py-7w">
        <RetourExperienceDiagPdf pdf={rex.guide_pdf?.url} />
      </section>
      <div className="fr-container flex flex-col gap-24 pt-6 lg:flex-row">
        <section className="w-full lg:w-72">
          {showContacts && <RetourExperienceDiagContacts contacts={contacts} />}
          {!showContacts && (
            <>
              <Separator className="my-6" />
              <div className={clsx("rounded-lg bg-dsfr-background-alt-blue-france p-4")}>
                <div>
                  Rendez-vous sur l’espace projet pour avoir le contact de la collectivité et des prestataires de ce
                  diagnostic
                </div>
                <Button
                  linkProps={{ href: PFMV_ROUTES.ESPACE_PROJET }}
                  className="mt-4 text-center"
                  priority="secondary"
                >
                  {"Démarrer sur l'espace projet !"}
                </Button>
              </div>
            </>
          )}
        </section>
        <section>
          <h1 className={"!mb-3 text-3xl md:text-[2.5rem] md:leading-[3rem]"}>{titre}</h1>
          {citations &&
            citations.length > 0 &&
            citations.map((citation) => (
              <CustomDSFRQuote key={citation.auteur} citation={citation} className="mb-11" />
            ))}
          {!isEmpty(lien_rex_diagnostics) && (
            <>
              <h2 className="mb-8">Combinaison de méthodes de diagnostic utilisées</h2>
              <RetourExperienceDiagCombinaison lienRexDiagnostics={lien_rex_diagnostics} />
            </>
          )}
          <RetourExperienceDiagPrincipauxResultats content={resultats} images={resultats_images} />
          {!!points_vigilance && (
            <>
              <h2 className="mb-4">Points de vigilance</h2>
              <CmsRichText label={points_vigilance} className="mb-20" />
            </>
          )}
          {!!apres && (
            <>
              <h2 className="mb-4">Et après ?</h2>
              <CmsRichText label={apres} className="mb-20" />
            </>
          )}
          {!!credits && (
            <>
              <h2 className="mb-4">Crédits</h2>
              <CmsRichText label={credits} />
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export const RetourExperienceDiagLabel = ({ children }: PropsWithChildren) => {
  return <div className="rounded-lg bg-black/80 px-3 py-2 font-bold">{children}</div>;
};
