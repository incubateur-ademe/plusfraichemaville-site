import { getCreditsImageForRetourExperience } from "@/src/helpers/credits-image";
import clsx from "clsx";
import { ImageLoader } from "../common/image-loader";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { RetourExperienceExtraInfoPanel } from "@/src/components/retourExperience/retour-experience-extra-info-panel";
import CmsRichText from "../common/CmsRichText";
import CustomDSFRQuote from "../common/CustomDSFRQuote";
import SituationRetourExperienceCard from "../retourExperience/SituationRetourExperienceCard";
import SolutionRetourExperienceCard from "../retourExperience/SolutionRetourExperienceCard";
import CalendrierRetourExperienceAccordion from "../retourExperience/CalendrierRetourExperienceAccordion";
import ItemRetourExperience from "../retourExperience/ItemRetourExperience";
import RetourExperienceCard from "../retourExperience/RetourExperienceCard";
import { RetourExperience } from "@/src/lib/strapi/types/api/retour-experience";
import { isEmpty } from "@/src/helpers/listUtils";
import { GenericLink } from "@/src/components/common/generic-links/generic-link";
import EspaceProjetIncentiveBanner from "@/src/components/common/espace-projet-incentive/espace-projet-incentive-banner";
import { PublishInformation } from "@/src/components/common/publish-information";
import { getFullUrl, PFMV_ROUTES } from "@/src/helpers/routes";
import { DiagnosticBadge } from "@/src/components/fiche-diagnostic/diagnostic-badge";
import { SolutionBadge } from "@/src/components/ficheSolution/solution-badge";
import Tag from "@codegouvfr/react-dsfr/Tag";
import { TYPE_SOLUTION_VERTE } from "@/src/helpers/type-fiche-solution";
import EspaceProjetIncentiveComponent
  from "@/src/components/common/espace-projet-incentive/espace-projet-incentive-component";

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

      <section className="fr-container fr-my-7w grid items-center lg:grid-cols-7 gap-10">
        {!isEmpty(retourExperience.citations) &&
          (<CustomDSFRQuote key={retourExperience.citations[0].auteur} citation={retourExperience.citations[0]} className="lg:col-span-4" />)
        }
        <EspaceProjetIncentiveComponent
          message="Obtenez vos solutions de rafraîchissement sur-mesure."
          description="En créant votre projet de A à Z."
          className={isEmpty(retourExperience.citations) ? "lg:col-span-7" : "lg:col-span-3"}
          imagePath="/images/espace-projet-incentive/icons/solutions-sur-mesure.svg"
        />
      </section>

      <div className="fr-container flex flex-col md:flex-row">
        <div className="min-w-0 flex-1  md:pl-12">
          <h1 className={"!mb-3 mt-4 text-3xl md:text-[2.5rem] md:leading-[3rem]"}>{retourExperience.titre}</h1>
          <PublishInformation updatedAt={retourExperience.updatedAt} />
          <CmsRichText
            label={retourExperience.description}
            className={"mt-8 text-xl leading-8 [&_p]:text-xl [&_p]:leading-8"}
          />
          <EspaceProjetIncentiveBanner
            message="Obtenez vos solutions de rafraîchissement sur-mesure."
            className="mt-10 md:mb-6"
            imagePath="/images/espace-projet-incentive/trouver-solutions.svg"
          />
          <div className={clsx("mt-10 flex w-fit flex-col flex-wrap gap-6 md:flex-row")}>
            <div className="flex-1">
              <SituationRetourExperienceCard
                titre="Avant le projet"
                situation={retourExperience.situation_avant}
                className={clsx("h-full", isModal && "w-96")}
              />
            </div>
            {!isModal && (
              <>
                <span className="fr-icon-arrow-right-line m-auto hidden md:block" />
                <span className="fr-icon-arrow-down-line m-auto md:hidden" />
              </>
            )}
            <div className="flex-1">
              <SituationRetourExperienceCard
                titre="Après le projet"
                situation={retourExperience.situation_apres}
                className={clsx("h-full", isModal && "w-96")}
              />
            </div>
          </div>
          {!isEmpty(solutions) && (
            <>
              <h2 className="mb-6 mt-10 text-3xl">Solutions réalisées</h2>
              {solutions.map((solution) => (
                <SolutionRetourExperienceCard
                  solution={solution}
                  key={solution.documentId}
                  displayFicheSolutionCard={isModal}
                  className={clsx("mb-4", isModal && "!mb-12 flex-col lg:flex-row")}
                />
              ))}
              <GenericLink page="fichesSolution" className="text-pfmv-dark-blue">
                Voir plus de solutions
              </GenericLink>
            </>
          )}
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

          <ItemRetourExperience title="Difficultés rencontrées" content={retourExperience.difficultes} level="title" />
          {(retourExperience.partenaires || retourExperience.ressources || retourExperience.credits) && (
            <>
              <h2 className="mb-4 mt-10 text-3xl">Pour en savoir plus</h2>
              <ItemRetourExperience title="Partenaires" content={retourExperience.partenaires} level="subtitle" />
              <ItemRetourExperience title="Ressources" content={retourExperience.ressources} level="subtitle" />
              <ItemRetourExperience title="Crédits" content={retourExperience.credits} level="subtitle" />
            </>
          )}
          {!!(linkedRetourExperiences && linkedRetourExperiences.length > 0 && !isModal) && (
            <div className="mt-12 rounded-2xl bg-dsfr-background-alt-grey p-8">
              <h2 className="mb-3 text-3xl">Découvrir d{"'"}autres projets réalisés</h2>
              <ul className="mb-6 flex grow list-none gap-6 overflow-x-auto !p-0">
                {retourExperience.retour_experiences?.map((rex) => (
                  <li key={rex.documentId}>
                    <RetourExperienceCard retourExperience={rex} />
                  </li>
                ))}
              </ul>
              <GenericLink page="retoursExperience" className="text-pfmv-dark-blue">
                Voir plus de projets réalisés
              </GenericLink>
            </div>
          )}
          {creditsImage.length > 0 && (
            <>
              <hr className="mt-12 pb-8" />
              <div className="mb-4 font-bold text-dsfr-text-title-grey">Crédits images</div>
              <div>{creditsImage.join(", ")}</div>
            </>
          )}
        </div>
      </div>
    </>
  );
};
