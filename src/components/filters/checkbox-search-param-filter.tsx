"use client";

import { CheckboxFilterDropdown, CheckboxFilterOption } from "@/src/components/filters/checkbox-filter-dropdown";
import { useMultipleValuesFilter } from "@/src/hooks/useMultipleValuesFilter";

type CheckboxSearchParamFilterProps = {
  filterName: string;
  label: string;
  iconId: string;
  options: CheckboxFilterOption[];
  className?: string;
  contentClassName?: string;
};

export const CheckboxSearchParamFilter = ({ filterName, ...props }: CheckboxSearchParamFilterProps) => {
  const { changeFilter, isFilterCodeSelected } = useMultipleValuesFilter(filterName);
  return <CheckboxFilterDropdown {...props} isSelected={isFilterCodeSelected} onToggle={changeFilter} />;
};
