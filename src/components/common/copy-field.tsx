"use client";

import clsx from "clsx";
import { useState } from "react";
import { Hidden } from "./hidden";

interface CopyFieldProps {
  label: string;
  value?: string | null;
  className?: string;
  noIcon?: boolean;
  onClick?: () => void;
}

export const CopyField = ({ label, value, className, onClick, noIcon }: CopyFieldProps) => {
  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopy = async (text?: string, field?: string) => {
    if (text && field) {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 1000);
    }
  };

  const handleClick = () => {
    if (onClick != null) {
      onClick();
    }
    handleCopy(value ?? undefined, label);
  };

  return (
    <div className="mb-2 flex">
      {value && (
        <button
          type="button"
          className={clsx("hover-transparent relative flex text-left", !noIcon && "gap-2")}
          onClick={handleClick}
          title="Cliquer pour copier"
        >
          {!noIcon && (
            <i
              className="ri-file-copy-line relative h-4 w-4 text-pfmv-navy before:!mb-3 before:!h-5 before:!w-5"
              aria-hidden="true"
            />
          )}
          <span
            className={clsx(
              "absolute -top-7 left-0 w-36 rounded-md bg-white",
              "py-1 text-center text-xs text-dsfr-text-default-grey shadow-pfmv-card-shadow",
              "pointer-events-none transition-opacity duration-200",
              copySuccess ? "opacity-100" : "opacity-0",
            )}
            aria-hidden="true"
          >
            {label} copié
          </span>
          <Hidden accessible>{`Copier ${label} : `}</Hidden>
          <span className={clsx("block pt-[2px]", className)}>{value}</span>
        </button>
      )}
      <span role="status" className="fr-sr-only">
        {copySuccess && `${label} copié`}
      </span>
    </div>
  );
};
