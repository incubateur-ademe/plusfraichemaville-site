"use client";
import clsx from "clsx";
import Tile from "@codegouvfr/react-dsfr/Tile";
import { useSession } from "next-auth/react";
import { PFMV_ROUTES } from "@/src/helpers/routes";
import { useProjetsStore } from "@/src/stores/projets/provider";

type EspaceProjetIncentiveComponentProps = {
  message: string;
  description?: string;
  imagePath: string;
  className?: string;
  small?: boolean;
};

export default function EspaceProjetIncentiveComponent({
  message,
  description,
  imagePath,
  className,
  small = false,
}: EspaceProjetIncentiveComponentProps) {
  const projetId = useProjetsStore((state) => state.currentProjetId);
  const status = useSession().status;
  if (projetId) {
    return null;
  }
  const href = status === "authenticated" ? PFMV_ROUTES.ESPACE_PROJET : PFMV_ROUTES.CONNEXION;

  return (
    <Tile
      orientation="horizontal"
      small={small}
      enlargeLinkOrButton
      title={message}
      titleAs="h2"
      detail={description}
      linkProps={{ href }}
      imageUrl={imagePath}
      imageAlt=""
      className={clsx(
        "!bg-dsfr-background-contrast-cumuls hover:!bg-dsfr-background-contrast-cumulus-hover",
        "active:!bg-dsfr-background-alt-blue-cumulus-active [&_a:active]:!bg-dsfr-background-alt-blue-cumulus-active",
        className,
      )}
    />
  );
}
