"use client";

import { ComponentProps } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CheckboxSearchParamFilter } from "@/src/components/filters/checkbox-search-param-filter";

type SearchParamFiltersBarProps = {
  filters: ComponentProps<typeof CheckboxSearchParamFilter>[];
  className?: string;
};

export const SearchParamFiltersBar = ({ filters, className = "mb-8 mt-8" }: SearchParamFiltersBarProps) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const clearAllFilters = () => {
    const params = new URLSearchParams(searchParams);
    filters.forEach(({ filterName }) => params.delete(filterName));
    router.push(pathname + "?" + params.toString(), { scroll: false });
  };

  return (
    <div className={className}>
      <div className="flex w-fit flex-wrap">
        {filters.map((filter) => (
          <CheckboxSearchParamFilter key={filter.filterName} {...filter} />
        ))}
      </div>
      <button className="hover:!bg-transparent mt-4 text-base underline" onClick={clearAllFilters}>
        Effacer tous les filtres
      </button>
    </div>
  );
};
