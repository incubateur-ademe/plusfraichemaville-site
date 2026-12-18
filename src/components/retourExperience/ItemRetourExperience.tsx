import CmsRichText from "@/src/components/common/CmsRichText";

export default function ItemRetourExperience({
  title,
  content,
  level,
}: {
  title: string;
  content?: string | null;
  level: "title" | "subtitle";
}) {
  const TitleTag = level === "title" ? "h2" : "h3";
  const titleClasses = level === "title" ? "fr-h2 mt-10" : "fr-h3 mt-5";

  return !content ? null : (
    <>
      <TitleTag className={titleClasses}>{title}</TitleTag>
      <CmsRichText label={content} />
    </>
  );
}
