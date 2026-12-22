"use client";

import { useEffect, useMemo } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@codegouvfr/react-dsfr/Button";
import Checkbox from "@codegouvfr/react-dsfr/Checkbox";
import RadioButtons from "@codegouvfr/react-dsfr/RadioButtons";
import { ProjetWithRelations } from "@/src/lib/prisma/prismaCustomTypes";
import { getProjetFichesIdsByType } from "@/src/components/common/generic-save-fiche/helpers";
import { TypeFiche } from "@/src/helpers/common";
import { useImmutableSwrWithFetcher, useSwrWithFetcher } from "@/src/hooks/use-swr-with-fetcher";
import { makeFicheSolutionUrlApi } from "@/src/components/ficheSolution/helpers";
import { FicheSolutionCardData } from "@/src/lib/strapi/types/api/fiche-solution";
import { notifications } from "@/src/components/common/notifications";
import { exportSyntheseProjetAction } from "@/src/actions/projets/export-synthese-projet-action";
import { ProjetSyntheseFormData, ProjetSyntheseFormSchema } from "./projet-synthese-form-schema";
import { EstimationRadioOptionLabel } from "./estimation-radio-option-label";
import { ProjetSyntheseFormSkeleton } from "./projet-synthese-form-skeleton";
import { isEmpty } from "@/src/helpers/listUtils";
import { dateToStringWithoutTime } from "@/src/helpers/dateUtils";
import { Spinner } from "@/src/components/common/spinner";
import { useUnsavedChanges } from "@/src/hooks/use-unsaved-changes";
import { POSTHOG_EVENTS } from "@/src/helpers/posthog/posthog-events";
import { useCapturePostHogEvent } from "@/src/hooks/useCapturePostHogEvent";
import { GET_CLIMADIAG_INFO_FOR_USER_PROJECTS, GET_FICHE_DIAGNOSTIC_BY_IDS } from "@/src/helpers/routes";
import { FicheDiagnosticCardData } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import { getValidatedIndiEnSimulationResults } from "@/src/helpers/indicateurs-environnementaux/indi-en-helpers";
import { useUserStore } from "@/src/stores/user/provider";
import { Climadiag } from "@/src/components/climadiag/types";
import { hasLczCoverage } from "@/src/components/climadiag/helpers";

const GENERATION_IN_PROGRESS_MESSAGE =
  "La génération de votre synthèse est en cours, si vous quittez la page maintenant vous annulerez son téléchargement.";

type ProjetSyntheseFormProps = {
  currentProjet?: ProjetWithRelations;
};

export const ProjetSyntheseForm = ({ currentProjet }: ProjetSyntheseFormProps) => {
  const selectedFichesDiagnosticIds =
    getProjetFichesIdsByType({ projet: currentProjet, typeFiche: TypeFiche.diagnostic }) ?? [];

  const { data: fichesDiagnostic, isLoading: isLoadingDiagnostic } = useImmutableSwrWithFetcher<
    FicheDiagnosticCardData[]
  >(selectedFichesDiagnosticIds.length > 0 ? GET_FICHE_DIAGNOSTIC_BY_IDS(selectedFichesDiagnosticIds) : null);

  const selectedFichesSolutionsIds =
    getProjetFichesIdsByType({ projet: currentProjet, typeFiche: TypeFiche.solution }) ?? [];

  const { data: fichesSolutions, isLoading } = useImmutableSwrWithFetcher<FicheSolutionCardData[]>(
    selectedFichesSolutionsIds.length > 0 ? makeFicheSolutionUrlApi(selectedFichesSolutionsIds) : null,
  );

  // Memoized so these keep a stable reference across re-renders (e.g. when the user toggles a
  // checkbox or picks an estimation) — the effects below reseed the form's default selection
  // from them, and would otherwise re-fire and overwrite the user's own choice on every render.
  const estimations = useMemo(
    () => currentProjet?.estimations?.filter((e) => !e.deleted_at) ?? [],
    [currentProjet?.estimations],
  );

  const projetAides = useMemo(() => currentProjet?.projetAides ?? [], [currentProjet?.projetAides]);

  const hasValidatedAnalyseSimplifiee = Boolean(getValidatedIndiEnSimulationResults(currentProjet));

  const userId = useUserStore((state) => state.userInfos?.id);
  const { data: climadiagInfos, isLoading: isLoadingClimadiag } = useSwrWithFetcher<Climadiag[] | null>(
    userId ? GET_CLIMADIAG_INFO_FOR_USER_PROJECTS(userId) : null,
  );
  // Until the climadiag infos are known, the climate section may still appear above the others:
  // only skeletons are shown meanwhile.
  const isClimadiagAvailabilityPending = !userId || isLoadingClimadiag;
  const climadiagInfo = climadiagInfos?.find((info) => info.code_insee === currentProjet?.collectivite?.code_insee);
  const hasClimadiag = Boolean(climadiagInfo);
  const hasCarteLcz = Boolean(climadiagInfo && hasLczCoverage(climadiagInfo));

  const form = useForm<ProjetSyntheseFormData>({
    resolver: zodResolver(ProjetSyntheseFormSchema),
    defaultValues: {
      includeCarteLcz: false,
      includeClimadiag: false,
      diagnosticIds: [],
      includeAnalyseSimplifiee: hasValidatedAnalyseSimplifiee,
      solutionIds: [],
      estimationId: estimations[0]?.id || null,
      aideIds: [],
    },
  });

  useUnsavedChanges(form.formState.isSubmitting, GENERATION_IN_PROGRESS_MESSAGE);

  const includeCarteLcz = form.watch("includeCarteLcz");
  const includeClimadiag = form.watch("includeClimadiag");
  const selectedDiagnosticIds = form.watch("diagnosticIds") || [];
  const includeAnalyseSimplifiee = form.watch("includeAnalyseSimplifiee");
  const selectedSolutionIds = form.watch("solutionIds") || [];
  const selectedEstimationId = form.watch("estimationId");
  const selectedAideIds = form.watch("aideIds") || [];

  useEffect(() => {
    form.setValue("includeCarteLcz", hasCarteLcz);
  }, [hasCarteLcz, form]);

  useEffect(() => {
    form.setValue("includeClimadiag", hasClimadiag);
  }, [hasClimadiag, form]);

  useEffect(() => {
    if (fichesDiagnostic && fichesDiagnostic.length > 0) {
      form.setValue(
        "diagnosticIds",
        fichesDiagnostic.map((fd) => fd.documentId),
      );
    }
  }, [fichesDiagnostic, form]);

  useEffect(() => {
    form.setValue("includeAnalyseSimplifiee", hasValidatedAnalyseSimplifiee);
  }, [hasValidatedAnalyseSimplifiee, form]);

  useEffect(() => {
    if (fichesSolutions && fichesSolutions.length > 0) {
      form.setValue(
        "solutionIds",
        fichesSolutions.map((fs) => fs.documentId),
      );
    }
  }, [fichesSolutions, form]);

  useEffect(() => {
    if (!isEmpty(estimations)) {
      form.setValue("estimationId", estimations[0].id);
    }
  }, [estimations]);

  useEffect(() => {
    if (!isEmpty(projetAides)) {
      form.setValue(
        "aideIds",
        projetAides.map((projetAide) => projetAide.aideId),
      );
    }
  }, [projetAides, form]);

  const { capturePostHogEvent } = useCapturePostHogEvent();

  const handleToggleDiagnostic = (documentId: string) => {
    const current = form.getValues("diagnosticIds") || [];
    if (current.includes(documentId)) {
      form.setValue(
        "diagnosticIds",
        current.filter((id) => id !== documentId),
      );
    } else {
      form.setValue("diagnosticIds", [...current, documentId]);
    }
  };

  const handleToggleSolution = (documentId: string) => {
    const current = form.getValues("solutionIds") || [];
    if (current.includes(documentId)) {
      form.setValue(
        "solutionIds",
        current.filter((id) => id !== documentId),
      );
    } else {
      form.setValue("solutionIds", [...current, documentId]);
    }
  };

  const handleToggleAide = (aideId: number) => {
    const current = form.getValues("aideIds") || [];
    if (current.includes(aideId)) {
      form.setValue(
        "aideIds",
        current.filter((id) => id !== aideId),
      );
    } else {
      form.setValue("aideIds", [...current, aideId]);
    }
  };

  const onSubmit: SubmitHandler<ProjetSyntheseFormData> = async (data) => {
    if (!currentProjet) {
      return;
    }

    const result = await exportSyntheseProjetAction(currentProjet.id, data);

    if (result.type === "success" && result.fileBase64) {
      const byteCharacters = atob(result.fileBase64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], {
        type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      });
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download =
        result.filename ||
        `Synthèse-PFMV-${currentProjet.nom.replaceAll(" ", "_")}-${dateToStringWithoutTime(new Date())?.replaceAll(
          "/",
          "",
        )}.pptx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      capturePostHogEvent(POSTHOG_EVENTS.DOWNLOAD_PROJET_SYNTHESE);
    } else {
      notifications(result.type, result.message);
    }
  };

  const hasDiagnostics = selectedFichesDiagnosticIds.length > 0;
  const hasSolutions = selectedFichesSolutionsIds.length > 0;
  const isSubmitting = form.formState.isSubmitting;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className="mt-8">
        <h2 className="text-lg font-bold">Sélectionnez les informations que vous souhaitez dans la synthèse.</h2>
        {isClimadiagAvailabilityPending ? (
          <ProjetSyntheseFormSkeleton />
        ) : (
          <ol className="mt-4 list-inside !pl-0">
            {hasClimadiag && (
              <li className="fr-h4">
                <span>Contexte et enjeux climatiques</span>
                <div className="mt-4 pl-12 text-base font-normal">
                  <Checkbox
                    className="mb-0"
                    options={[
                      ...(hasCarteLcz
                        ? [
                            {
                              label: "Cartographies des zones climatiques locales (LCZ)",
                              nativeInputProps: {
                                checked: includeCarteLcz,
                                onChange: () => form.setValue("includeCarteLcz", !includeCarteLcz),
                              },
                            },
                          ]
                        : []),
                      {
                        label: "Climadiag (climat futur)",
                        nativeInputProps: {
                          checked: includeClimadiag,
                          onChange: () => form.setValue("includeClimadiag", !includeClimadiag),
                        },
                      },
                    ]}
                  />
                </div>
              </li>
            )}
            <li className="fr-h4">
              <span>Diagnostic de l’espace</span>
              <div className="mt-4 pl-12 text-base font-normal">
                {hasValidatedAnalyseSimplifiee ? (
                  <Checkbox
                    className="mb-4"
                    options={[
                      {
                        label: "Analyse simplifiée de la surchauffe de mon espace",
                        nativeInputProps: {
                          checked: includeAnalyseSimplifiee,
                          onChange: () => form.setValue("includeAnalyseSimplifiee", !includeAnalyseSimplifiee),
                        },
                      },
                    ]}
                  />
                ) : (
                  <p className="mb-4 text-base text-dsfr-text-mention-grey">
                    Analyse simplifiée de la surchauffe de mon espace pas encore réalisée.
                  </p>
                )}
                {!hasDiagnostics || (!isLoadingDiagnostic && (!fichesDiagnostic || fichesDiagnostic.length === 0)) ? (
                  <p className="text-base text-dsfr-text-mention-grey">
                    Aucune méthode de diagnostic ajoutée au projet
                  </p>
                ) : (
                  <Checkbox
                    classes={{ content: "ml-10" }}
                    legend="Méthodes de diagnostic approfondi retenues"
                    options={(fichesDiagnostic || []).map((fd) => ({
                      label: fd.titre,
                      nativeInputProps: {
                        checked: selectedDiagnosticIds.includes(fd.documentId),
                        onChange: () => handleToggleDiagnostic(fd.documentId),
                      },
                    }))}
                  />
                )}
              </div>
            </li>
            <li className="fr-h4">
              <span>Solutions de rafraîchissement retenues</span>
              <div className="mt-4 pl-12 text-base font-normal">
                {!hasSolutions || (!isLoading && (!fichesSolutions || fichesSolutions.length === 0)) ? (
                  <p className="text-base text-dsfr-text-mention-grey">
                    Aucune solution de rafraîchissement ajoutée au projet
                  </p>
                ) : (
                  <Checkbox
                    className="mb-0"
                    options={(fichesSolutions || []).map((fs) => ({
                      label: fs.titre,
                      nativeInputProps: {
                        checked: selectedSolutionIds.includes(fs.documentId),
                        onChange: () => handleToggleSolution(fs.documentId),
                      },
                    }))}
                  />
                )}
              </div>
            </li>
            <li className="fr-h4">
              <span>Estimation budgétaire</span>
              <div className="mt-4 pl-12 text-base font-normal">
                {estimations.length === 0 ? (
                  <p className="text-base text-dsfr-text-mention-grey">Aucune estimation ajoutée au projet</p>
                ) : (
                  <RadioButtons
                    className="mb-0"
                    options={[
                      {
                        label: "Aucune estimation",
                        nativeInputProps: {
                          name: "estimationId",
                          value: "",
                          checked: !selectedEstimationId,
                          onChange: () => form.setValue("estimationId", null),
                        },
                      },
                      ...estimations.map((estimation) => ({
                        label: <EstimationRadioOptionLabel estimation={estimation} />,
                        nativeInputProps: {
                          name: "estimationId",
                          value: estimation.id,
                          checked: selectedEstimationId === estimation.id,
                          onChange: () => form.setValue("estimationId", estimation.id),
                        },
                      })),
                    ]}
                  />
                )}
              </div>
            </li>
            <li className="fr-h4">
              <span>Aides retenues</span>
              <div className="mt-4 pl-12 text-base font-normal">
                {projetAides.length === 0 ? (
                  <p className="text-base text-dsfr-text-mention-grey">Aucune aide ajoutée au projet</p>
                ) : (
                  <Checkbox
                    className="mb-0"
                    options={projetAides.map((projetAide) => ({
                      label: projetAide.aide.name ?? "",
                      nativeInputProps: {
                        checked: selectedAideIds.includes(projetAide.aideId),
                        onChange: () => handleToggleAide(projetAide.aideId),
                      },
                    }))}
                  />
                )}
              </div>
            </li>
          </ol>
        )}
      </div>

      <div className="mt-10">
        {isSubmitting ? (
          <Button type="submit" disabled>
            <span className="flex items-center gap-2">
              Télécharger la synthèse
              <Spinner className="!size-6" pathColor="fill-dsfr-text-mention-grey" />
            </span>
          </Button>
        ) : (
          <Button
            iconId="ri-download-2-line"
            iconPosition="right"
            type="submit"
            disabled={!currentProjet || isClimadiagAvailabilityPending}
          >
            Télécharger la synthèse
          </Button>
        )}
        <div className="mt-2 text-sm text-dsfr-text-mention-grey">Format : PPTX</div>
      </div>
    </form>
  );
};
