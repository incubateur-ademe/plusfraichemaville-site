import clsx from "clsx";
import CmsRichText from "./CmsRichText";

type CreditsComponentProps = {
  label: string;
  credits?: string | null;
  className?: string;
};

export const CreditsComponent = ({ label, credits, className }: CreditsComponentProps) => (
  <div className={clsx("text-center italic", className)}>
    <span>{label} : </span>
    <CmsRichText
      label={credits}
      className="inline [&>*]:!mx-auto [&>*]:!justify-items-center [&_p:first-child]:inline"
    />
  </div>
);
