import clsx from "clsx";
import Image from "next/image";
import ToggleSwitch from "@codegouvfr/react-dsfr/ToggleSwitch";

type ProjetVisibilityProps = {
  isPublic?: boolean | null;
  isLoading?: boolean;
  onVisibilityChange: (_checked: boolean) => void;
  disabled?: boolean;
  reduced?: boolean;
};

export const ProjetVisibility = ({
  isPublic,
  isLoading,
  onVisibilityChange,
  disabled,
  reduced = false,
}: ProjetVisibilityProps) => {
  const Badge = !isLoading ? (
    <p
      className={clsx(
        "fr-badge fr-badge--sm fr-badge--no-icon mb-2",
        isPublic ? "fr-badge--success" : "!text-dsfr-background-flat-red-marianne",
        reduced && "h-fit",
      )}
    >
      {isPublic ? (
        <Image src="/images/annuaire/annuaire-france-visible.svg" className="mr-1" width={11} height={11} alt="" />
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="mr-1 size-3"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          {/* eslint-disable-next-line max-len */}
          <path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 10.5858L9.17157 7.75736L7.75736 9.17157L10.5858 12L7.75736 14.8284L9.17157 16.2426L12 13.4142L14.8284 16.2426L16.2426 14.8284L13.4142 12L16.2426 9.17157L14.8284 7.75736L12 10.5858Z"></path>
        </svg>
      )}
      {isPublic ? "Visible" : "Masqué"} {reduced ? "sur l'annuaire" : "sur l'annuaire des projets"}
    </p>
  ) : (
    <div className="mb-2 h-[1.3575rem] w-[265px] animate-pulse rounded bg-dsfr-contrast-grey"></div>
  );

  const Toggle = !isLoading ? (
    <ToggleSwitch
      labelPosition="left"
      classes={{ label: `font-bold` }}
      label="Souhaitez-vous rendre votre projet visible aux collectivités de la communauté Plus fraîche ma ville ?"
      inputTitle=""
      showCheckedHint={false}
      checked={isPublic ?? undefined}
      disabled={disabled}
      onChange={onVisibilityChange}
    />
  ) : (
    <div className="-mr-8 h-6 w-[72px] rounded-full py-4">
      <div className="h-6 w-10 rounded-full bg-dsfr-contrast-grey"></div>
    </div>
  );

  if (reduced) {
    return (
      <div className="rounded-lg bg-dsfr-background-default-grey-hover p-4">
        {Badge}
        {Toggle}
      </div>
    );
  }

  return (
    <div className="mb-14 mt-16 rounded-[20px] bg-dsfr-background-default-grey-hover p-8">
      {Badge}
      <div className="flex justify-between">
        <div className="flex flex-col gap-4 text-sm [&>p]:mb-0">
          {Toggle}
          <p>
            Grâce à la Carte des projets disponible sur votre espace projet, découvrez les initiatives voisines en
            matière de rafraîchissement urbain, échangez avec d'autres porteurs de projets et obtenez des contacts de
            prestataires. Pour faciliter les échanges entre pairs, nous vous invitons à rendre votre projet visible par
            les autres membres de la communauté Plus fraîche ma ville.
          </p>
          <p>
            En tant {`qu'administrateur d'un`} projet, vos prénom, nom et adresse mail seront partagés uniquement avec
            les collectivités utilisatrices du service.
          </p>
        </div>
      </div>
    </div>
  );
};
