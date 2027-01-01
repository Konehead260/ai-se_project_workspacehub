import { describe, expect, it } from "vitest";
import type { Project, Task } from "../types/models";
import { buildProjectWithTaskCount } from "./projectMetrics";

const project: Project = {
  _id: "project-1",
  organizationId: "org-1",
  name: "Test project",
  description: "Project for task count tests",
  createdBy: "user-1",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

const buildTask = (id: string, projectId: string): Task => ({
  _id: id,
  organizationId: "org-1",
  projectId,
  title: `Task ${id}`,
  description: "Task for project metrics test",
  status: "todo",
  priority: "medium",
  assignedTo: null,
  dueDate: null,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
});

describe("buildProjectWithTaskCount", () => {
  it("returns a task count of zero when there are no tasks", () => {
    expect(buildProjectWithTaskCount(project, [])).toEqual({
      ...project,
      taskCount: 0,
    });
  });

  it("counts only tasks belonging to the project", () => {
    const tasks = [
      buildTask("task-1", project._id),
      buildTask("task-2", "project-2"),
    ];

    expect(buildProjectWithTaskCount(project, tasks)).toEqual({
      ...project,
      taskCount: 1,
    });
  });
});
