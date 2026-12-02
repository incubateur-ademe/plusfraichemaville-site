import clsx from "clsx";
import { GenericSaveBaseProps } from ".";
import Button from "@codegouvfr/react-dsfr/Button";
import { ButtonProps } from "@codegouvfr/react-dsfr/src/Button";

interface GenericSaveFicheButtonBaseProps extends Omit<GenericSaveBaseProps, "type"> {
  className?: string;
  update: () => void;
  isSaved?: boolean;
  labels?: { saved: string; notSaved: string };
}

export const GenericSaveButtonElement = ({
  className,
  update,
  isSaved,
  labels,
  size = "medium",
  variant = "default",
}: GenericSaveFicheButtonBaseProps & Pick<ButtonProps, "size">) => {
  if (variant === "primary-square") {
    return (
      <div className={clsx(className, "relative z-[1]")}>
        {isSaved ? (
          <Button onClick={update} priority="primary" size="large" iconId="fr-icon-check-line" iconPosition="right">
            {labels?.saved || "Ajoutée au projet"}
          </Button>
        ) : (
          <Button onClick={update} priority="primary" size="large">
            {labels?.notSaved || "Ajouter au projet"}
          </Button>
        )}
      </div>
    );
  }
  if (variant === "secondary-square") {
    return (
      <div className={clsx(className, "relative z-[1]")}>
        <Button
          onClick={update}
          className="w-full justify-center"
          iconId={isSaved ? "fr-icon-check-line" : "fr-icon-add-line"}
          iconPosition="right"
          priority={isSaved ? "primary" : "secondary"}
          size="small"
        >
          {isSaved ? labels?.saved || "Ajoutée au projet" : labels?.notSaved || "Ajouter au projet"}
        </Button>
      </div>
    );
  }
  return (
    <div className={clsx(className, "relative z-[1]")}>
      {isSaved ? (
        <Button
          onClick={update}
          className="rounded-3xl"
          iconId="fr-icon-check-line"
          iconPosition="right"
          priority="primary"
          size={size}
        >
          {labels?.saved || "Ajoutée au projet"}
        </Button>
      ) : (
        <Button
          onClick={update}
          className="rounded-3xl"
          iconId="fr-icon-add-line"
          iconPosition="right"
          priority="secondary"
          size={size}
        >
          {labels?.notSaved || "Ajouter au projet"}
        </Button>
      )}
    </div>
  );
};
