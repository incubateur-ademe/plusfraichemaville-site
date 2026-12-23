import { prismaClient } from "@/src/lib/prisma/prismaClient";

/**
 * Remplit les colonnes latitude / longitude de la table "referentiel_commune"
 * à partir de l'API Découpage administratif (geo.api.gouv.fr, DINUM / Etalab).
 *
 * Le point utilisé est le "centre" de la commune (centroïde du contour, recalé à l'intérieur de la commune).
 * Les arrondissements municipaux (Paris, Lyon, Marseille) sont aussi récupérés au cas où ils seraient en base.
 *
 * Usage : pnpm run fill-commune-coordinates [--only-missing]
 */

const GEO_API_URL = "https://geo.api.gouv.fr/communes";
const BATCH_SIZE = 1000;

type GeoApiCommune = {
  code: string;
  nom: string;
  centre?: { type: "Point"; coordinates: [number, number] };
};

type Coordinates = { latitude: number; longitude: number };

async function fetchGeoApiCommunes(type?: "arrondissement-municipal"): Promise<GeoApiCommune[]> {
  const params = new URLSearchParams({ fields: "code,nom,centre", format: "json", geometry: "centre" });
  if (type) {
    params.set("type", type);
  }
  const response = await fetch(`${GEO_API_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Erreur geo.api.gouv.fr (${response.status}) : ${await response.text()}`);
  }
  return response.json();
}

async function buildCoordinatesByInsee(): Promise<Map<string, Coordinates>> {
  console.log("🌍 Récupération des communes depuis geo.api.gouv.fr...");
  const [communes, arrondissements] = await Promise.all([
    fetchGeoApiCommunes(),
    fetchGeoApiCommunes("arrondissement-municipal"),
  ]);
  console.log(`✓ ${communes.length} communes et ${arrondissements.length} arrondissements municipaux récupérés`);

  const coordinatesByInsee = new Map<string, Coordinates>();
  for (const commune of [...communes, ...arrondissements]) {
    if (!commune.centre) {
      continue;
    }
    const [longitude, latitude] = commune.centre.coordinates;
    coordinatesByInsee.set(commune.code, { latitude, longitude });
  }
  return coordinatesByInsee;
}

async function main() {
  const onlyMissing = process.argv.includes("--only-missing");
  console.log(
    `🚀 Remplissage des coordonnées des communes${onlyMissing ? " (uniquement celles sans coordonnées)" : ""}\n`,
  );

  const coordinatesByInsee = await buildCoordinatesByInsee();

  const dbCommunes = await prismaClient.referentiel_commune.findMany({
    select: { insee: true, nom: true },
    where: onlyMissing ? { OR: [{ latitude: null }, { longitude: null }] } : undefined,
  });
  console.log(`\n📄 ${dbCommunes.length} communes à traiter en base`);

  const toUpdate: { insee: string; latitude: number; longitude: number }[] = [];
  const notFound: string[] = [];
  for (const commune of dbCommunes) {
    const coordinates = coordinatesByInsee.get(commune.insee);
    if (coordinates) {
      toUpdate.push({ insee: commune.insee, ...coordinates });
    } else {
      notFound.push(`${commune.nom} (${commune.insee})`);
    }
  }

  console.log("\n💾 Mise à jour de la base...");
  let updated = 0;
  for (let i = 0; i < toUpdate.length; i += BATCH_SIZE) {
    const batch = toUpdate.slice(i, i + BATCH_SIZE);
    updated += await prismaClient.$executeRaw`
      UPDATE pfmv."referentiel_commune" AS c
      SET "latitude" = v.latitude, "longitude" = v.longitude
      FROM UNNEST(
        ${batch.map((row) => row.insee)}::text[],
        ${batch.map((row) => row.latitude)}::double precision[],
        ${batch.map((row) => row.longitude)}::double precision[]
      ) AS v(insee, latitude, longitude)
      WHERE c."insee" = v.insee
    `;
    console.log(`   ${Math.min(i + BATCH_SIZE, toUpdate.length)}/${toUpdate.length}`);
  }

  console.log(`\n✅ ${updated} communes mises à jour`);
  if (notFound.length > 0) {
    console.log(`\n⚠️  ${notFound.length} communes introuvables dans geo.api.gouv.fr :`);
    console.log(notFound.join("\n"));
  }
}

main()
  .then(() => {
    console.log("\n🎉 Script terminé");
    process.exit(0);
  })
  .catch((error) => {
    console.error("\n❌ Erreur :", error);
    process.exit(1);
  })
  .finally(async () => {
    await prismaClient.$disconnect();
  });
