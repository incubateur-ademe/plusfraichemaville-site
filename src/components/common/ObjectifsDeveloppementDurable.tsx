import Image from "next/image";
type ObjectifDeveloppementDurable = { numero: number; description?: string | null };

export default function ObjectifsDeveloppementDurable({
  objectifs,
  imageSize = 100,
  titleClassName = "font-bold",
}: {
  objectifs: ObjectifDeveloppementDurable[] | undefined;
  imageSize?: number;
  titleClassName?: string;
}) {
  if (objectifs && objectifs.length > 0) {
    return (
      <div>
        <div className={titleClassName}>Objectifs du Développement Durable</div>
        <div className={"flex flex-wrap gap-2"}>
          {objectifs.map((odd) => {
            const label = odd.description ? `${odd.numero}. ${odd.description}` : `Objectif ${odd.numero}`;
            return (
              <Image
                key={odd.numero}
                src={`/images/odd/odd${odd.numero}.svg`}
                alt={label}
                title={label}
                width={imageSize}
                height={imageSize}
              />
            );
          })}
        </div>
      </div>
    );
  }
}
