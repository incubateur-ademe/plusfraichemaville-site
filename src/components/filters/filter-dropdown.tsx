"use client";

import Accordion from "@codegouvfr/react-dsfr/Accordion";
import clsx from "clsx";
import { ReactNode, useRef, useState } from "react";
import { useClickOutsideManagement } from "@/src/hooks/use-click-outside-management";

type FilterDropdownProps = {
  label: string;
  iconId: string;
  children: NonNullable<ReactNode>;
  className?: string;
};

export const FilterDropdown = ({ label, iconId, children, className }: FilterDropdownProps) => {
  const [expanded, setExpanded] = useState(false);
  const filterRef = useRef<HTMLInputElement>(null);
  useClickOutsideManagement({
    ref: filterRef,
    action: () => {
      setExpanded(false);
    },
  });
  return (
    // The opened dropdown is raised above its siblings so its values are not hidden by the next filters (mobile)
    <div className={clsx("relative h-12 w-52 shrink-0", expanded ? "z-[510]" : "z-[500]", className)}>
      <Accordion
        onExpandedChange={() => setExpanded(!expanded)}
        expanded={expanded}
        ref={filterRef}
        className={clsx(
          "absolute left-0 top-0 h-fit w-full !border-x-[1px] !border-x-dsfr-border-default-grey",
          "bg-dsfr-background-default-grey",
          "annuaireFilterAccordion",
        )}
        label={
          <>
            <i className={clsx(iconId, "!mb-4 mr-2 size-4 before:!size-4")} aria-hidden="true" />
            {label}
          </>
        }
      >
        {/* DSFR removes the accordion content padding on mobile */}
        <div className="px-4 md:px-0">{children}</div>
      </Accordion>
    </div>
  );
};
