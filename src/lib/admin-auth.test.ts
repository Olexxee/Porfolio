import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppError } from "@/lib/app-error";

const mocks = vi.hoisted(() => ({
  headers: vi.fn(),
  redirect: vi.fn(),
  getAuth: vi.fn(),
  isAuthConfigured: vi.fn(),
  findFirst: vi.fn(),
  getSession: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ headers: mocks.headers }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("@/lib/auth", () => ({
  getAuth: mocks.getAuth,
  isAuthConfigured: mocks.isAuthConfigured,
}));
vi.mock("@/lib/prisma", () => ({
  getPrisma: () => ({ account: { findFirst: mocks.findFirst } }),
}));

import { getAdminSession, requireAdminApi } from "./admin-auth";

const session = {
  user: { id: "session-user-id", email: "owner@example.com" },
  session: { id: "session-id" },
};

describe("admin server authorization", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.ADMIN_GITHUB_ID = "130187370";
    mocks.headers.mockResolvedValue(new Headers());
    mocks.isAuthConfigured.mockReturnValue(true);
    mocks.getSession.mockResolvedValue(session);
    mocks.getAuth.mockReturnValue({ api: { getSession: mocks.getSession } });
    mocks.findFirst.mockResolvedValue({ id: "linked-github-account" });
  });

  it("fails closed when authentication configuration is incomplete", async () => {
    mocks.isAuthConfigured.mockReturnValue(false);

    await expect(getAdminSession()).resolves.toBeNull();
    expect(mocks.getAuth).not.toHaveBeenCalled();
    expect(mocks.findFirst).not.toHaveBeenCalled();
  });

  it("rejects requests without a valid session before querying linked accounts", async () => {
    mocks.getSession.mockResolvedValue(null);

    await expect(getAdminSession()).resolves.toBeNull();
    expect(mocks.findFirst).not.toHaveBeenCalled();
  });

  it("requires the session user to own the configured GitHub account", async () => {
    mocks.findFirst.mockResolvedValue(null);

    await expect(getAdminSession()).resolves.toBeNull();
    expect(mocks.findFirst).toHaveBeenCalledWith({
      where: {
        userId: "session-user-id",
        providerId: "github",
        accountId: "130187370",
      },
      select: { id: true },
    });
  });

  it("returns a session only when its user has the configured GitHub account linked", async () => {
    await expect(getAdminSession()).resolves.toBe(session);
  });

  it("returns a service-unavailable error when auth is not configured", async () => {
    mocks.isAuthConfigured.mockReturnValue(false);

    await expect(requireAdminApi()).rejects.toMatchObject({
      status: 503,
      code: "AUTH_NOT_CONFIGURED",
    });
  });

  it("returns unauthorized when the session is not the configured owner", async () => {
    mocks.findFirst.mockResolvedValue(null);

    await expect(requireAdminApi()).rejects.toMatchObject({
      status: 401,
      code: "UNAUTHORIZED",
    });
  });

  it("allows the configured owner session through the API guard", async () => {
    await expect(requireAdminApi()).resolves.toBe(session);
  });
});
