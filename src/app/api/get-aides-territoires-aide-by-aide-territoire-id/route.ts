import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/next-auth/auth";
import { fetchAideFromAidesTerritoiresById } from "@/src/lib/aidesTerritoires/fetch";

export async function GET(request: NextRequest) {
  const aideTerritoireId = Number(request.nextUrl.searchParams.get("aideTerritoireId"));
  if (!Number.isInteger(aideTerritoireId) || aideTerritoireId <= 0) {
    return NextResponse.json(null, { status: 400 });
  }

  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json(null, { status: 401 });
  }

  const result = await fetchAideFromAidesTerritoiresById(aideTerritoireId);
  if (!result) {
    return NextResponse.json(null, { status: 502 });
  }
  return NextResponse.json(result);
}
