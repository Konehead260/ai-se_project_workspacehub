import type {
  Project,
  ProjectWithTaskCount,
  Task,
} from "./models";
import { buildProjectWithTaskCount } from "../utils/projectMetrics";

export const exampleProject: Project = {
  _id: "project-website-redesign",
  organizationId: "organization-acme",
  name: "Website Redesign",
  description: "Modernize the public website and improve conversion.",
  createdBy: "user-alex",
  createdAt: "2026-01-10T09:00:00.000Z",
  updatedAt: "2026-01-12T16:30:00.000Z",
};

export const exampleTask: Task = {
  _id: "task-wireframes",
  organizationId: "organization-acme",
  projectId: "project-website-redesign",
  title: "Create homepage wireframes",
  description: "Draft and review the first-pass homepage wireframes.",
  status: "in_progress",
  priority: "high",
  assignedTo: "user-alex",
  dueDate: "2026-02-06T17:00:00.000Z",
  createdAt: "2026-01-12T16:45:00.000Z",
  updatedAt: "2026-01-14T11:15:00.000Z",
};

export const exampleProjectWithTaskCount: ProjectWithTaskCount =
  buildProjectWithTaskCount(exampleProject, [exampleTask]);
