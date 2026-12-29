import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { RetourExperienceDiagnostic } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";
import { ImageLoader } from "../common/image-loader";
import CmsRichText from "../common/CmsRichText";
import { CreditsComponent } from "../common/credits-component";
import { RetourExperienceDiagInformations } from "./retour-experience-diag-informations";
import { RetourExperienceDiagContacts } from "./retour-experience-diag-contacts";
import { RetourExperienceDiagContactsIncentive } from "./retour-experience-diag-contacts-incentive";
import CustomDSFRQuote from "../common/CustomDSFRQuote";
import { RetourExperienceDiagPdf } from "./retour-experience-diag-pdf";
import { RetourExperienceDiagPrincipauxResultats } from "./retour-experience-diag-principaux-resultats";
import { PropsWithChildren } from "react";
import clsx from "clsx";
import { getFullUrl, PFMV_ROUTES } from "@/src/helpers/routes";
import { PublishInformation } from "@/src/components/common/publish-information";
import { DiagnosticBadge } from "../fiche-diagnostic/diagnostic-badge";
import { RetourExperienceDiagRealises } from "@/src/components/retour-experience-diag/retour-experience-diag-realises";
import { RetourExperienceDiagLies } from "@/src/components/retour-experience-diag/retour-experience-diag-lies";
import { isEmpty } from "@/src/helpers/listUtils";
import CallOut from "@codegouvfr/react-dsfr/CallOut";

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
    retour_experience_diagnostics,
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
          mobileSrc={getStrapiImageUrl(rex.image_principale, STRAPI_IMAGE_KEY_SIZE.medium)}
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
      <section className="fr-container fr-my-7w">
        <RetourExperienceDiagInformations rex={rex} />
        <div className={clsx("fr-mt-7w", !!citations && "grid gap-6 md:grid-cols-2")}>
          <div>
            <h2 className="fr-h2">Besoin</h2>
            <CmsRichText label={besoin} />
          </div>
          {citations && <CustomDSFRQuote citation={citations} className="mb-11" />}
        </div>
      </section>
      {lien_rex_diagnostics?.some((lien) => !!lien.fiche_diagnostic) && (
        <section className="fr-p-7w bg-dsfr-background-alt-yellow-tournesol">
          <RetourExperienceDiagRealises lienRexDiagnostics={lien_rex_diagnostics} />
        </section>
      )}
      <section className="fr-container fr-py-7w flex flex-col items-start gap-12 md:flex-row">
        <RetourExperienceDiagPdf pdf={rex.guide_pdf?.url} classname="basis-[60%] max-w-[41rem]" />
        {showContacts ? (
          <RetourExperienceDiagContacts contacts={contacts ?? []} />
        ) : (
          <RetourExperienceDiagContactsIncentive />
        )}
      </section>
      <section className="fr-container fr-pb-4w">
        <RetourExperienceDiagPrincipauxResultats content={resultats} images={resultats_images ?? []} />
        {!!points_vigilance && (
          <CallOut
            id="points-de-vigilance"
            title="Points de vigilance"
            iconId="ri-alert-line"
            titleAs="h2"
            className="fr-my-6w"
            classes={{
              title: "fr-h4",
              text: "ml-4",
              root: "before:text-dsfr-border-default-blue-cumulus bg-dsfr-beige-galet",
            }}
            colorVariant="blue-cumulus"
            bodyAs="div"
          >
            <CmsRichText label={points_vigilance} />
          </CallOut>
        )}
        {!!apres && (
          <>
            <h2 className="fr-h2">Et après ?</h2>
            <CmsRichText label={apres} className="fr-mb-6w" />
          </>
        )}
        {!!credits && <CreditsComponent label="Crédits" credits={credits} />}
      </section>
      {!isEmpty(retour_experience_diagnostics) && (
        <section className="fr-py-7w bg-dsfr-background-alt-yellow-tournesol">
          <RetourExperienceDiagLies retoursExperienceDiag={retour_experience_diagnostics} showContacts={showContacts} />
        </section>
      )}
    </div>
  );
};

export const RetourExperienceDiagLabel = ({ children }: PropsWithChildren) => {
  return <div className="rounded-lg bg-black/80 px-3 py-2 font-bold">{children}</div>;
};
