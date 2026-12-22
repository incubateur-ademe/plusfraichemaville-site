import clsx from "clsx";
import CmsRichText from "../common/CmsRichText";

type FicheDiagnosticBlocTextProps = {
  title: string;
  text?: string | null;
  classname?: string;
};

export const FicheDiagnosticBlocText = ({ text, title, classname }: FicheDiagnosticBlocTextProps) => {
  return (
    <div className={clsx("grow basis-0", classname)}>
      <h2 className="fr-h2">{title}</h2>
      <CmsRichText label={text ?? ""} />
    </div>
  );
};
