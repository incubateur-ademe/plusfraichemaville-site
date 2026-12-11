import { ReactNode } from "react";
import { FilterDropdown } from "@/src/components/filters/filter-dropdown";

type AnnuaireFilterType = {
  code: "type-espace" | "statut-projet" | "budget";
  label: string;
  iconId: string;
};

type AnnuaireFiltersAccordionProps = {
  code: AnnuaireFilterType["code"];
  children: NonNullable<ReactNode>;
  className?: string;
};

const filters: AnnuaireFilterType[] = [
  { code: "type-espace", label: "Type d'espace", iconId: "ri-tree-line" },
  { code: "statut-projet", label: "Statut du projet", iconId: "ri-bar-chart-2-line" },
  { code: "budget", label: "Budget", iconId: "ri-money-euro-circle-line" },
];

export const AnnuaireFiltersAccordion = ({ code, children, className }: AnnuaireFiltersAccordionProps) => {
  const filter = filters.find((f) => f.code === code);
  return (
    <FilterDropdown label={filter?.label ?? ""} iconId={filter?.iconId ?? ""} className={className}>
      {children}
    </FilterDropdown>
  );
};
