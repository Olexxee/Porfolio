import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppError } from "@/lib/app-error";

const mocks = vi.hoisted(() => ({
  requireAdminApi: vi.fn(),
  listProjects: vi.fn(),
  createProject: vi.fn(),
  getProfile: vi.fn(),
  updateProfile: vi.fn(),
}));

vi.mock("@/lib/admin-auth", () => ({ requireAdminApi: mocks.requireAdminApi }));
vi.mock("@/modules/projects/project.controller", () => ({
  listProjectsController: mocks.listProjects,
  createProjectController: mocks.createProject,
}));
vi.mock("@/modules/site-profile/profile.controller", () => ({
  getProfileController: mocks.getProfile,
  updateProfileController: mocks.updateProfile,
}));

import { GET as listProjectsRoute, POST as createProjectRoute } from "./projects/route";
import { GET as getProfileRoute, PATCH as updateProfileRoute } from "./profile/route";

const request = new Request("http://localhost/api/admin/resource", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({}),
});

const success = () => Promise.resolve(new Response(null, { status: 204 }));

describe("admin API route authorization", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.requireAdminApi.mockResolvedValue({ user: { id: "owner" } });
    mocks.listProjects.mockImplementation(success);
    mocks.createProject.mockImplementation(success);
    mocks.getProfile.mockImplementation(success);
    mocks.updateProfile.mockImplementation(success);
  });

  it("rejects every admin endpoint before invoking its controller", async () => {
    mocks.requireAdminApi.mockRejectedValue(
      new AppError(401, "UNAUTHORIZED", "A valid owner session is required."),
    );

    const responses = await Promise.all([
      listProjectsRoute(),
      createProjectRoute(request),
      getProfileRoute(),
      updateProfileRoute(request),
    ]);

    expect(responses.map((response) => response.status)).toEqual([401, 401, 401, 401]);
    expect(mocks.requireAdminApi).toHaveBeenCalledTimes(4);
    expect(mocks.listProjects).not.toHaveBeenCalled();
    expect(mocks.createProject).not.toHaveBeenCalled();
    expect(mocks.getProfile).not.toHaveBeenCalled();
    expect(mocks.updateProfile).not.toHaveBeenCalled();
  });

  it("allows all admin controllers only after the owner guard succeeds", async () => {
    const responses = await Promise.all([
      listProjectsRoute(),
      createProjectRoute(request),
      getProfileRoute(),
      updateProfileRoute(request),
    ]);

    expect(responses.map((response) => response.status)).toEqual([204, 204, 204, 204]);
    expect(mocks.requireAdminApi).toHaveBeenCalledTimes(4);
    expect(mocks.listProjects).toHaveBeenCalledTimes(1);
    expect(mocks.createProject).toHaveBeenCalledTimes(1);
    expect(mocks.getProfile).toHaveBeenCalledTimes(1);
    expect(mocks.updateProfile).toHaveBeenCalledTimes(1);
  });
});
