import z from "zod";
import { CollectiviteFormSchema } from "@/src/forms/commune/collectivite-form-schema";
import { StatutProjet } from "@/src/generated/prisma/browser";

export const ProjetInfoFormSchema = z.object({
  projetId: z.number().optional(),
  isPublic: z.boolean(),
  nom: z.string().min(1, { message: "Veuillez renseigner le nom du projet" }),
  typeEspace: z.string().min(1, { message: "Veuillez renseigner l'espace sur lequel vous souhaitez agir" }),
  adresse: z
    .object(
      {
        label: z.string().optional(),
        banInfo: z.any().optional(),
      },
      { invalid_type_error: "Le format de votre adresse est invalide." },
    )
    .optional(),
  collectivite: CollectiviteFormSchema,
  statut: z.nativeEnum(StatutProjet).optional(),
});
export type ProjetInfoFormData = z.infer<typeof ProjetInfoFormSchema>;
