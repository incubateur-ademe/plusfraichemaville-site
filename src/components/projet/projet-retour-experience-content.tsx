import { getCreditsImageForRetourExperience } from "@/src/helpers/credits-image";
import clsx from "clsx";
import { ImageLoader } from "../common/image-loader";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { RetourExperienceExtraInfoPanel } from "@/src/components/retourExperience/retour-experience-extra-info-panel";
import CmsRichText from "../common/CmsRichText";
import CustomDSFRQuote from "../common/CustomDSFRQuote";
import SituationRetourExperienceCard from "../retourExperience/SituationRetourExperienceCard";
import { SolutionsRetourExperience } from "@/src/components/retourExperience/solutions-retour-experience";
import CalendrierRetourExperienceAccordion from "../retourExperience/CalendrierRetourExperienceAccordion";
import ItemRetourExperience from "../retourExperience/ItemRetourExperience";
import RetourExperienceCard from "../retourExperience/RetourExperienceCard";
import { RetourExperience } from "@/src/lib/strapi/types/api/retour-experience";
import { isEmpty } from "@/src/helpers/listUtils";
import { GenericLink } from "@/src/components/common/generic-links/generic-link";
import EspaceProjetIncentiveBanner from "@/src/components/common/espace-projet-incentive/espace-projet-incentive-banner";
import { PublishInformation } from "@/src/components/common/publish-information";
import { getFullUrl, PFMV_ROUTES } from "@/src/helpers/routes";
import { SolutionBadge } from "@/src/components/ficheSolution/solution-badge";
import EspaceProjetIncentiveComponent from "@/src/components/common/espace-projet-incentive/espace-projet-incentive-component";
import CallOut from "@codegouvfr/react-dsfr/CallOut";
import { CreditsComponent } from "@/src/components/common/credits-component";

type RetourExperienceContentProps = {
  retourExperience: RetourExperience;
  isModal?: boolean;
};

export const RetourExperienceContent = ({ retourExperience, isModal }: RetourExperienceContentProps) => {
  const creditsImage = getCreditsImageForRetourExperience(retourExperience);
  const solutions = retourExperience.solution_retour_experiences;
  const linkedRetourExperiences = retourExperience.retour_experiences;
  return (
    <>
      <link rel="canonical" href={getFullUrl(PFMV_ROUTES.RETOUR_EXPERIENCE_PROJET(retourExperience.slug))} />
      <div className="fr-container fr-mb-4w">
        <ImageLoader
          width={1920}
          height={415}
          className="max-h-[22rem] border-2 border-solid border-dsfr-border-default-blue-cumulus object-cover"
          src={getStrapiImageUrl(retourExperience.image_principale, STRAPI_IMAGE_KEY_SIZE.large)}
          alt=""
          unoptimized
        />
      </div>
      <section className="fr-container fr-mb-7w">
        <div className="mb-4 flex items-center gap-2 text-sm uppercase">
          <SolutionBadge className="mb-0" />
          <span className="text-dsfr-text-mention-grey">mise en place par une collectivité</span>
        </div>
        <h1 className="fr-h1 mb-3">{retourExperience.titre}</h1>
        <PublishInformation updatedAt={retourExperience.updatedAt} />
        <CmsRichText label={retourExperience.description} className="fr-mt-2w fr-text--lg" />
        <RetourExperienceExtraInfoPanel retourExperience={retourExperience} className="mt-12" />
      </section>

      <section className="fr-container fr-my-7w grid items-center gap-10 lg:grid-cols-7">
        {!isEmpty(retourExperience.citations) && (
          <CustomDSFRQuote
            key={retourExperience.citations[0].auteur}
            citation={retourExperience.citations[0]}
            className="lg:col-span-4 lg:last:col-span-7"
          />
        )}
        <EspaceProjetIncentiveComponent
          message="Obtenez vos solutions de rafraîchissement sur-mesure."
          description="En créant votre projet de A à Z."
          className="lg:col-span-3 lg:first:col-span-7"
          imagePath="/images/espace-projet-incentive/icons/solutions-sur-mesure.svg"
        />
      </section>
      <section className="fr-container fr-my-7w grid gap-10 md:grid-cols-2">
        <SituationRetourExperienceCard
          titre="Avant le projet"
          situation={retourExperience.situation_avant}
          className={clsx("size-full", isModal && "w-96")}
        />
        <SituationRetourExperienceCard
          titre="Après le projet"
          situation={retourExperience.situation_apres}
          className={clsx("size-full", isModal && "w-96")}
        />
      </section>
      <section className="fr-my-7w bg-dsfr-background-contrast-info">
        <SolutionsRetourExperience solutions={solutions} isModal={isModal} />
      </section>
      <section className="fr-container fr-my-7w">
        {!isEmpty(retourExperience.calendrier) && !isModal && (
          <div className="fr-accordions-group">
            <h2 className="mb-6 mt-10 text-3xl">Calendrier</h2>
            <CalendrierRetourExperienceAccordion etapes={retourExperience.calendrier} />
          </div>
        )}
        <ItemRetourExperience title="Budget et financements" content={retourExperience.financement} level="title" />
        {retourExperience.financement && (
          <EspaceProjetIncentiveBanner
            message="Découvrez tous les financements pour votre projet en vous inscrivant."
            className="md:my-6"
            imagePath="/images/espace-projet-incentive/euros.svg"
          />
        )}
        <CallOut
          title="Difficultés rencontrées"
          iconId="fr-icon-info-line"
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
          <CmsRichText label={retourExperience.difficultes} />
        </CallOut>
      </section>

      <div className="fr-container flex-1  md:pl-12">
        {(retourExperience.partenaires || retourExperience.ressources || retourExperience.credits) && (
          <>
            <h2 className="mb-4 mt-10 text-3xl">Pour en savoir plus</h2>
            <ItemRetourExperience title="Partenaires" content={retourExperience.partenaires} level="subtitle" />
            <ItemRetourExperience title="Ressources" content={retourExperience.ressources} level="subtitle" />
            <CreditsComponent label="Crédits" credits={retourExperience.credits} className="mt-12" />
          </>
        )}
      </div>
      <section className="fr-my-7w bg-dsfr-background-contrast-info">
        {!!(linkedRetourExperiences && linkedRetourExperiences.length > 0 && !isModal) && (
          <div className="fr-container fr-py-4w justify-items-center">
            <h2 className="fr-h2">Découvrir d{"'"}autres projets réalisés</h2>
            <ul className="my-10 flex w-full grow list-none gap-6 overflow-x-auto !p-0">
              {retourExperience.retour_experiences?.map((rex) => (
                <li key={rex.documentId}>
                  <RetourExperienceCard retourExperience={rex} />
                </li>
              ))}
            </ul>
            <div className="text-center">
              <GenericLink page="retoursExperience" className="fr-btn">
                Voir plus de projets réalisés
              </GenericLink>
            </div>
          </div>
        )}
        {creditsImage.length > 0 && (
          <>
            <hr className="mt-12 pb-8" />
            <div className="mb-4 font-bold text-dsfr-text-title-grey">Crédits images</div>
            <div>{creditsImage.join(", ")}</div>
          </>
        )}
      </section>
    </>
  );
};
