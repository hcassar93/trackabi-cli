import { getFromApi } from "../utils/client.js";
import { printJson, printTable } from "../utils/output.js";

interface MembersOptions {
  profile?: string;
  json?: boolean;
  page?: number;
  pageSize?: number;
  reverse?: boolean;
}

interface MemberRecord extends Record<string, unknown> {
  id: number;
  name?: string;
  email?: string;
  role?: string;
  is_active?: boolean;
}

export async function membersCommand(options: MembersOptions): Promise<void> {
  const members = await getFromApi<MemberRecord[]>("/api/v1/members", {
    profile: options.profile,
    query: {
      ...(options.page ? { page: options.page } : {}),
      ...(options.pageSize ? { page_size: options.pageSize } : {}),
      ...(options.reverse ? { reverse: 1 } : {}),
    },
  });

  if (options.json) {
    printJson(members);
    return;
  }

  printTable(members, [
    { key: "id", title: "ID" },
    { key: "name", title: "Name" },
    { key: "email", title: "Email" },
    { key: "role", title: "Role" },
    { key: "is_active", title: "Active" },
  ]);
}
