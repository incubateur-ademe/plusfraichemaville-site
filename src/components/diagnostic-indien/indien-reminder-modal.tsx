"use client";
import Image from "next/image";
import { PFMV_ROUTES } from "@/src/helpers/routes";
import Button from "@codegouvfr/react-dsfr/Button";
import { createModal } from "@codegouvfr/react-dsfr/Modal";
import clsx from "clsx";
import { comebackLaterDiagnosticSimulationAction } from "@/src/actions/diagnostic-simulation/comeback-later-diagnostic-simulation-action";
import { useRouter } from "next/navigation";
import LinkWithoutPrefetch from "@/src/components/common/link-without-prefetch";

export default function IndienReminderModal({ projetId }: { projetId: number }) {
  const modal = createModal({
    id: "indien-reminder-modal",
    isOpenedByDefault: false,
  });
  const router = useRouter();

  const onComebackLater = async () => {
    await comebackLaterDiagnosticSimulationAction(+projetId);
    router.push(PFMV_ROUTES.ESPACE_PROJET_DIAGNOSTIC_CHOIX_PARCOURS(projetId));
  };

  return (
    <div>
      <Button className="fr-btn mb-4" nativeButtonProps={modal.buttonProps}>
        Commencer le calcul
      </Button>
      <div>
        <i className={clsx("ri-timer-line", "fr-icon--sm mr-1 mt-4 text-dsfr-text-mention-grey")} aria-hidden="true" />
        <span className="text-sm text-dsfr-text-mention-grey">
          <strong>10 min</strong>, si le métré est déjà réalisé.{" "}
          <span className="cursor-pointer underline hover:decoration-1" role="button" onClick={() => modal.open()}>
            Voir les données à préparer pour le questionnaire
          </span>
        </span>
      </div>

      <modal.Component
        title="Pour calculer vos indicateurs, vous aurez besoin d’observer l’espace à rafraîchir
        et d’en connaître le métré suivant :"
        className="custom-modal md-modal"
        titleProps={{ className: "text-pfmv-navy" }}
      >
        <div className="flex flex-row flex-wrap gap-6">
          <div>
            <Image
              src="/images/fiches-diagnostic/indicateurs-environnementaux/tribu-exemple-plan.jpg"
              alt=""
              width={1033}
              height={628}
              className="max-w-[30rem] "
            />
            <div className="mt-2 text-xs italic text-dsfr-text-mention-grey">Plan de masse des éléments à métrer</div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="font-bold">Liste des éléments :</div>
            <div className=" mb-2">
              <i
                className="fr-icon-success-fill mr-2 text-dsfr-background-action-high-success-hover"
                aria-hidden="true"
              />
              Nombre et maturité des arbres
            </div>
            <div className=" mb-2">
              <i
                className="fr-icon-success-fill mr-2 text-dsfr-background-action-high-success-hover"
                aria-hidden="true"
              />
              Surface végétaliseé au sol
            </div>
            <div className=" mb-2">
              <i
                className="fr-icon-success-fill mr-2 text-dsfr-background-action-high-success-hover"
                aria-hidden="true"
              />
              Surface et types de revêtement au sol
            </div>
            <div className=" mb-2">
              <i
                className="fr-icon-success-fill mr-2 text-dsfr-background-action-high-success-hover"
                aria-hidden="true"
              />
              Surface de fontaine et de bassins d’eau
            </div>
            <div className=" mb-2">
              <i
                className="fr-icon-success-fill mr-2 text-dsfr-background-action-high-success-hover"
                aria-hidden="true"
              />
              Surface et type de toiture
            </div>
          </div>
        </div>
        <div className="mt-6 font-bold text-pfmv-navy">
          À tout moment vous avez la possibilité d’enregistrer vos réponses et de revenir plus tard.
        </div>
        <div>
          <LinkWithoutPrefetch
            className="fr-btn mb-6 mr-6 mt-6"
            href={PFMV_ROUTES.ESPACE_PROJET_DIAGNOSTIC_INDICATEURS_QUESTIONS(projetId)}
          >
            C’est parti !
          </LinkWithoutPrefetch>
          <Button onClick={() => onComebackLater()} priority="secondary">
            Revenir plus tard
          </Button>
        </div>
      </modal.Component>
    </div>
  );
}
