export const FicheDiagnosticCardSkeleton = () => {
  return (
    <div className="h-[25rem] w-72 border border-solid border-dsfr-border-default-grey bg-white">
      <div className="animate-pulse">
        <div className="h-28 w-full shrink-0 bg-dsfr-contrast-grey"></div>
        <div className="mx-auto mt-8 h-3 w-4/5 rounded-xl bg-dsfr-contrast-grey" />
        <div className="mx-auto mt-4 h-3 w-4/5 rounded-xl bg-dsfr-contrast-grey" />
        <div className="mx-auto mt-4 h-3 w-4/5 rounded-xl bg-dsfr-contrast-grey" />
      </div>
    </div>
  );
};
