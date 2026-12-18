import { ReactNode } from "react";

type FicheDiagnosticCardInfoRowProps = {
  label: string;
  value: string;
  icons?: ReactNode;
};

export const FicheDiagnosticCardInfoRow = ({ label, value, icons }: FicheDiagnosticCardInfoRowProps) => (
  <div className="flex items-center justify-between gap-2 border-t border-dsfr-border-default-grey py-2">
    <div className="text-xs leading-5 text-dsfr-text-mention-grey">
      <div>{label}</div>
      <div className="font-bold">{value}</div>
    </div>
    <div className="flex shrink-0 gap-0.5">{icons}</div>
  </div>
);
