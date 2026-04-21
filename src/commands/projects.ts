import { getFromApi } from "../utils/client.js";
import { printJson, printTable } from "../utils/output.js";

interface ProjectsOptions {
  profile?: string;
  json?: boolean;
  page?: number;
  pageSize?: number;
  reverse?: boolean;
}

interface ProjectTasksOptions {
  profile?: string;
  json?: boolean;
}

interface ProjectRecord extends Record<string, unknown> {
  id: number;
  name: string;
  status?: string;
  client_name?: string;
  hourly_rate?: number;
}

export async function projectsCommand(options: ProjectsOptions): Promise<void> {
  const projects = await getFromApi<ProjectRecord[]>("/api/v1/projects", {
    profile: options.profile,
    query: {
      ...(options.page ? { page: options.page } : {}),
      ...(options.pageSize ? { page_size: options.pageSize } : {}),
      ...(options.reverse ? { reverse: 1 } : {}),
    },
  });

  if (options.json) {
    printJson(projects);
    return;
  }

  printTable(projects, [
    { key: "id", title: "ID" },
    { key: "name", title: "Name" },
    { key: "status", title: "Status" },
    { key: "client_name", title: "Client" },
    { key: "hourly_rate", title: "Rate" },
  ]);
}

interface TaskRecord extends Record<string, unknown> {
  id: number;
  name: string;
  status?: string;
  is_billable?: boolean;
}

export async function projectTasksCommand(
  projectId: string,
  options: ProjectTasksOptions,
): Promise<void> {
  const tasks = await getFromApi<TaskRecord[]>(
    `/api/v1/projects/${projectId}/tasks`,
    {
      profile: options.profile,
    },
  );

  if (options.json) {
    printJson(tasks);
    return;
  }

  printTable(tasks, [
    { key: "id", title: "ID" },
    { key: "name", title: "Name" },
    { key: "status", title: "Status" },
    { key: "is_billable", title: "Billable" },
  ]);
}
