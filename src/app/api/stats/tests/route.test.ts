import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "../route";
import { getNorthStarStats } from "@/src/lib/prisma/prisma-analytics-queries";

vi.mock("@/src/lib/prisma/prisma-analytics-queries");

const getStats = (query = "") => GET(new NextRequest(`http://localhost/api/stats${query}`));

describe("GET /api/stats", () => {
  beforeEach(() => {
    // Jeudi 15 janvier 2026
    vi.useFakeTimers({ now: new Date("2026-01-15T12:00:00Z"), toFake: ["Date"] });
    vi.mocked(getNorthStarStats).mockResolvedValue([]);
  });
  afterEach(() => vi.useRealTimers());

  it.each([
    { query: "?since=1&periodicity=year", range: "year", dateFrom: "2026-01-01" },
    { query: "?since=2&periodicity=month", range: "month", dateFrom: "2025-12-01" },
    { query: "?since=2&periodicity=week", range: "week", dateFrom: "2026-01-05" },
    { query: "?since=3&periodicity=day", range: "day", dateFrom: "2026-01-13" },
    { query: "", range: "month", dateFrom: "2024-03-15" },
  ])("calcule la période de « $query »", async ({ query, range, dateFrom }) => {
    expect((await getStats(query)).status).toBe(200);
    expect(getNorthStarStats).toHaveBeenCalledWith({ dateFrom: new Date(dateFrom), range });
  });

  it("convertit les scores en nombres", async () => {
    const periode = new Date("2026-01-01");
    vi.mocked(getNorthStarStats).mockResolvedValue([{ score: "12", periode }] as never);
    expect((await (await getStats()).json()).stats).toEqual([{ value: 12, date: periode.toISOString() }]);
  });

  it.each(["?since=-1", "?since=5001", "?since=abc", "?periodicity=siecle"])("refuse « %s »", async (query) => {
    expect((await getStats(query)).status).toBe(400);
    expect(getNorthStarStats).not.toHaveBeenCalled();
  });
});
