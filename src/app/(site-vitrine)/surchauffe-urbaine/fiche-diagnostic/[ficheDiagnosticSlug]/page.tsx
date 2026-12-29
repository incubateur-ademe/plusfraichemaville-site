import { FicheDiagnosticComponent } from "@/src/components/fiches-diagnostic/fiche-diagnostic-component";
import { getAllFichesDiagnostic, getFicheDiagnosticBySlug } from "@/src/lib/strapi/queries/fiches-diagnostic-queries";
import { notFound } from "next/navigation";
import SiteVitrineBreadcrumb from "@/src/components/common/site-vitrine-breadcumb/site-vitrine-breadcrumb";
import { BREADCRUMB_SURCHAUFFE_URBAINE_FICHE_DIAG } from "@/src/components/common/site-vitrine-breadcumb/site-vitrine-breadcumb-list";
import { Metadata } from "next";
import { computeMetadata } from "@/src/helpers/metadata/helpers";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { removeContactsFromFicheDiagnostic } from "@/src/helpers/retour-experience-diag";
import { customCaptureException } from "@/src/lib/sentry/sentryCustomMessage";

type PageProps = {
  params: Promise<{ ficheDiagnosticSlug: string }>;
};

export async function generateStaticParams() {
  const allFichesDiagnostic = await getAllFichesDiagnostic();
  return allFichesDiagnostic.map((ficheDiagnostic) => ({
    ficheDiagnosticSlug: ficheDiagnostic.slug || "",
  }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const ficheDiagnostic = await getFicheDiagnosticBySlug(params.ficheDiagnosticSlug);
  return computeMetadata(
    ficheDiagnostic?.titre || "Méthode de diagnostic",
    ficheDiagnostic?.description_courte,
    getStrapiImageUrl(ficheDiagnostic?.image_icone, STRAPI_IMAGE_KEY_SIZE.medium),
  );
}

export default async function FicheDiagnosticSiteVitrinePage({ params }: PageProps) {
  const resolvedParams = await params;

  const ficheDiagnostic = await getFicheDiagnosticBySlug(resolvedParams.ficheDiagnosticSlug);

  if (!ficheDiagnostic) {
    customCaptureException(
      `Fiche diagnostic non trouvée ${resolvedParams.ficheDiagnosticSlug}`,
      new Error("Fiche diagnostic non trouvée"),
    );
    return notFound();
  }

  return (
    <>
      <div className="fr-container">
        <SiteVitrineBreadcrumb step={BREADCRUMB_SURCHAUFFE_URBAINE_FICHE_DIAG} />
      </div>
      <FicheDiagnosticComponent ficheDiagnostic={removeContactsFromFicheDiagnostic(ficheDiagnostic)} />
    </>
  );
}
