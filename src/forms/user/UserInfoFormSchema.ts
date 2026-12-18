import z from "zod";
import { ALL_FONCTIONS_PRINCIPALES } from "@/src/helpers/fonction-principale";

export const UserInfoFormSchema = z.object({
  email: z.string().min(1, { message: "Veuillez renseigner votre email" }).email("Merci de renseigner un email valide"),
  nom: z.string().min(1, { message: "Veuillez renseigner votre nom" }),
  prenom: z.string().min(1, { message: "Veuillez renseigner votre prénom" }),
  poste: z.string(),
  fonctionPrincipale: z.string().refine((value) => (ALL_FONCTIONS_PRINCIPALES as readonly string[]).includes(value), {
    message: "Veuillez choisir votre fonction principale",
  }),
  nomEtablissement: z.string().min(1, { message: "Veuillez renseigner votre établissement de rattachement" }),
  canalAcquisition: z.string().min(1, { message: "Veuillez renseigner le canal par lequel vous nous avez connus" }),
  customCanalAcquisition: z.string(),
  acceptCommunicationProduit: z.boolean(),
  acceptCommunicationSuiviProjet: z.boolean(),
  subscribeToNewsletter: z.boolean().optional(),
});
export type UserInfoFormData = z.infer<typeof UserInfoFormSchema>;
