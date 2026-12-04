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
};

export default function EspaceProjetIncentiveComponent({
  message,
  description,
  imagePath,
  className,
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
      enlargeLinkOrButton
      title={message}
      titleAs="h2"
      desc={description}
      linkProps={{ href }}
      imageUrl={imagePath}
      imageAlt=""
      className={clsx(
        "hover:!bg-dsfr-background-contrast-blue-france-hover !bg-dsfr-background-contrast-info",
        className,
      )}
    />
  );
}
