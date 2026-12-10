import Badge from "@codegouvfr/react-dsfr/Badge";
import clsx from "clsx";

type FicheDiagnosticBadgeProps = {
  className?: string;
};

export const SolutionBadge = ({ className }: FicheDiagnosticBadgeProps) => (
  <Badge className={clsx("bg-dsfr-border-action-low-blue-cumulus text-pfmv-navy", className)}>Solution</Badge>
);
