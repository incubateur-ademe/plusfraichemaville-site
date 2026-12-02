"use client";

import React, { MouseEvent } from "react";
import Card from "@codegouvfr/react-dsfr/Card";
import clsx from "clsx";

type RetourExperienceDiagPdfProps = {
  pdf?: string;
  classname?: string;
};

export const RetourExperienceDiagPdf = ({ pdf, classname }: RetourExperienceDiagPdfProps) => {
  if (!pdf) return null;

  const download = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!pdf) return;
    try {
      const response = await fetch(`/api/download-pdf?url=${encodeURIComponent(pdf)}`);
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = pdf.split("/").pop() || "document.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Erreur lors du téléchargement:", error);
    }
  };

  return (
    <Card
      title="Pour aller plus loin"
      linkProps={{ href: pdf, download: true, target: "_blank", onClick: download }}
      horizontal
      imageUrl="/images/rex-diagnostic/rex-diag-pdf.jpg"
      imageAlt=""
      nativeImgProps={{ className: "object-contain" }}
      enlargeLink
      endDetail="PDF"
      desc="Télécharger le diagnostic réalisé complet depuis le guide de l'Ademe."
      classes={{
        root: "fr-card--download",
        desc: "!fr-text--md",
        img: "!size-full !top-0 !left-0",
        header: "!basis-[45%]",
      }}
      className={clsx(classname)}
    />
  );
};
