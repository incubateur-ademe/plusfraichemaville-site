"use client";
import { useUserStore } from "@/src/stores/user/provider";
import { AgentConnectInfo } from "@/src/lib/prisma/prismaCustomTypes";
import clsx from "clsx";

export const ContactIframe = ({ objetContact, className }: { objetContact?: string; className?: string }) => {
  const user = useUserStore((state) => state.userInfos);
  const userEmail = user?.email;
  const userSiret = (user?.agentconnect_info as AgentConnectInfo | null)?.siret;
  const queryParams = {
    ...(userEmail && { email: userEmail }),
    ...(user?.nom && { nom: user.nom }),
    ...(user?.prenom && { prenom: user.prenom }),
    ...(userSiret && { siret: userSiret }),
    ...(objetContact && { "objet-besoins": objetContact }),
  };
  const searchParams = new URLSearchParams(queryParams);

  return (
    <iframe
      title="Formulaire de contact"
      className={clsx("w-full", className)}
      src={`https://cloud.contact.ademe.fr/contact-pfmv?${searchParams}`}
    />
  );
};
