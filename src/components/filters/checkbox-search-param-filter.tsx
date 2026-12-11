"use client";

import Checkbox from "@codegouvfr/react-dsfr/Checkbox";
import { FilterDropdown } from "@/src/components/filters/filter-dropdown";
import { useMultipleValuesFilter } from "@/src/hooks/useMultipleValuesFilter";

type CheckboxSearchParamFilterProps = {
  filterName: string;
  label: string;
  iconId: string;
  options: { label: string; value: string }[];
  className?: string;
  contentClassName?: string;
};

export const CheckboxSearchParamFilter = ({
  filterName,
  label,
  iconId,
  options,
  className,
  contentClassName,
}: CheckboxSearchParamFilterProps) => {
  const { changeFilter, isFilterCodeSelected } = useMultipleValuesFilter(filterName);
  return (
    <FilterDropdown label={label} iconId={iconId} className={className}>
      <Checkbox
        className={contentClassName}
        options={options.map((option) => ({
          label: option.label,
          nativeInputProps: {
            value: option.value,
            onChange: () => changeFilter(option.value),
            checked: isFilterCodeSelected(option.value),
          },
        }))}
      />
    </FilterDropdown>
  );
};
