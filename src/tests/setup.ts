import { vi } from "vitest";

// Mocks communs à tous les tests : aucun ne doit atteindre la base, le réseau, Sentry ou l'authentification réelle.
vi.mock("server-only", () => ({}));
vi.mock("next-auth", () => ({ getServerSession: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn(), revalidateTag: vi.fn() }));
vi.mock("next/headers", () => ({ headers: vi.fn() }));
vi.mock("@/src/lib/next-auth/auth", () => ({ auth: vi.fn(), authOptions: {} }));
vi.mock("@/src/lib/sentry/sentryCustomMessage", () => ({ captureError: vi.fn(), customCaptureException: vi.fn() }));
vi.mock("@/src/lib/prisma/prismaClient", () => ({ prismaClient: {} }));

vi.stubGlobal("fetch", vi.fn());
