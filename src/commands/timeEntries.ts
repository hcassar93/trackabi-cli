import { getFromApi } from "../utils/client.js";
import { printJson, printTable } from "../utils/output.js";

interface TimeEntriesOptions {
  profile?: string;
  json?: boolean;
  page?: number;
  pageSize?: number;
  reverse?: boolean;
}

interface TimeEntryRecord extends Record<string, unknown> {
  id: number;
  member_name?: string;
  project_name?: string;
  task_name?: string;
  start_date?: string;
  duration?: number;
  billable?: boolean;
}

export async function timeEntriesCommand(
  options: TimeEntriesOptions,
): Promise<void> {
  const timeEntries = await getFromApi<TimeEntryRecord[]>("/api/v1/time-entries", {
    profile: options.profile,
    query: {
      ...(options.page ? { page: options.page } : {}),
      ...(options.pageSize ? { page_size: options.pageSize } : {}),
      ...(options.reverse ? { reverse: 1 } : {}),
    },
  });

  if (options.json) {
    printJson(timeEntries);
    return;
  }

  printTable(timeEntries, [
    { key: "id", title: "ID" },
    { key: "member_name", title: "Member" },
    { key: "project_name", title: "Project" },
    { key: "task_name", title: "Task" },
    { key: "start_date", title: "Date" },
    { key: "duration", title: "Duration" },
    { key: "billable", title: "Billable" },
  ]);
}
