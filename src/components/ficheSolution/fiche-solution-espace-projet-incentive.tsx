import Image from "next/image";
import Card from "@codegouvfr/react-dsfr/Card";
import { PFMV_ROUTES } from "@/src/helpers/routes";

export const FicheSolutionEspaceProjetIncentive = () => (
  <Card
    title="Vous ne savez pas par où commencer ?"
    desc="Créez votre compte, laissez-vous guider dans la création de votre projet !"
    titleAs="h2"
    linkProps={{ href: PFMV_ROUTES.ESPACE_PROJET }}
    horizontal
    shadow
    enlargeLink
    endDetail="Rendez-vous sur votre espace projet"
    imageComponent={
      <Image
        src="/images/espace-projet-incentive/icons/annuaire.svg"
        alt=""
        width={118}
        height={118}
        className="!size-[7.375rem] !object-contain"
      />
    }
    classes={{
      title: "!text-xl",
      link: "after:!bg-pfmv-navy",
      header: "!w-auto !basis-auto",
      img: "flex items-center justify-center pt-4 md:pt-0",
    }}
    className="flex-1 md:max-w-[50%]"
  />
);
