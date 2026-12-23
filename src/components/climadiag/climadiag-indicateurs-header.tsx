import { Hidden } from "@/src/components/common/hidden";

type ClimadiagIndicateursHeaderProps = {
  city: string;
  isPDF?: boolean;
};

export const ClimadiagIndicateursHeader = ({ city, isPDF }: ClimadiagIndicateursHeaderProps) => {
  return (
    <h3 className=" mb-4 text-xl font-bold text-dsfr-text-label-blue-france">
      {!isPDF && <i className="ri-map-pin-line mr-1 before:!w-[14px]" aria-hidden="true" />}
      <Hidden accessible>Localisation : </Hidden>
      {city}
    </h3>
  );
};
