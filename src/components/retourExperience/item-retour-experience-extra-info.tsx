import CmsRichText from "@/src/components/common/CmsRichText";

type ItemRetourExperienceExtraInfoProps = {
  title: string;
  content?: string | null;
};

export const ItemRetourExperienceExtraInfo = ({ title, content }: ItemRetourExperienceExtraInfoProps) =>
  !content ? null : (
    <div className="flex flex-wrap gap-x-1 text-dsfr-text-title-grey">
      <span>{title} :</span>
      <CmsRichText label={content} className="font-bold [&_p]:mb-0 [&_p]:inline" />
    </div>
  );
