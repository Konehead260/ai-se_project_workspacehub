import { describe, expect, it } from "vitest";
import type { User, UserRole } from "../types/models";
import { canCreateProject, isPrivilegedRole } from "./permissions";

const buildUser = (role: UserRole): User => ({
  _id: `${role}-user`,
  firstName: "Test",
  lastName: "User",
  email: `${role}@example.com`,
  organizationId: "test-org",
  role,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
});

describe("isPrivilegedRole", () => {
  it("returns true for owners", () => {
    expect(isPrivilegedRole("owner")).toBe(true);
  });

  it("returns true for admins", () => {
    expect(isPrivilegedRole("admin")).toBe(true);
  });

  it("returns false for members", () => {
    expect(isPrivilegedRole("member")).toBe(false);
  });

  it("returns false for a missing role", () => {
    expect(isPrivilegedRole(null)).toBe(false);
  });
});

describe("canCreateProject", () => {
  it("returns true for owners", () => {
    expect(canCreateProject(buildUser("owner"))).toBe(true);
  });

  it("returns true for admins", () => {
    expect(canCreateProject(buildUser("admin"))).toBe(true);
  });

  it("returns false for members", () => {
    expect(canCreateProject(buildUser("member"))).toBe(false);
  });

  it("returns false for a missing user", () => {
    expect(canCreateProject(null)).toBe(false);
  });
});
