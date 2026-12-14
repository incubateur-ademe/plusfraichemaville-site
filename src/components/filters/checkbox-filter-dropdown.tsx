"use client";

import Checkbox from "@codegouvfr/react-dsfr/Checkbox";
import { FilterDropdown } from "@/src/components/filters/filter-dropdown";

export type CheckboxFilterOption = { label: string; value: string };

type CheckboxFilterDropdownProps = {
  label: string;
  iconId: string;
  options: CheckboxFilterOption[];
  isSelected: (_value: string) => boolean;
  onToggle: (_value: string) => void;
  className?: string;
  contentClassName?: string;
};

export const CheckboxFilterDropdown = ({
  label,
  iconId,
  options,
  isSelected,
  onToggle,
  className,
  contentClassName,
}: CheckboxFilterDropdownProps) => {
  const selectedCount = options.filter((option) => isSelected(option.value)).length;
  return (
    <FilterDropdown
      label={selectedCount > 0 ? `${label} (${selectedCount})` : label}
      iconId={iconId}
      className={className}
    >
      <Checkbox
        className={contentClassName}
        classes={{ root: "!mb-0", inputGroup: "hover:bg-dsfr-background-default-grey-hover" }}
        options={options.map((option) => ({
          label: option.label,
          nativeInputProps: {
            value: option.value,
            onChange: () => onToggle(option.value),
            checked: isSelected(option.value),
          },
        }))}
      />
    </FilterDropdown>
  );
};
