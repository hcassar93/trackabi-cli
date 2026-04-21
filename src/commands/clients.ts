import { getFromApi } from "../utils/client.js";
import { printJson, printTable } from "../utils/output.js";

interface ClientsOptions {
  profile?: string;
  json?: boolean;
  page?: number;
  pageSize?: number;
  reverse?: boolean;
}

interface ClientRecord extends Record<string, unknown> {
  id: number;
  name: string;
  short_name?: string | null;
  contact_person?: string | null;
  email?: string | null;
  currency?: string | null;
}

export async function clientsCommand(options: ClientsOptions): Promise<void> {
  const clients = await getFromApi<ClientRecord[]>("/api/v1/clients", {
    profile: options.profile,
    query: {
      ...(options.page ? { page: options.page } : {}),
      ...(options.pageSize ? { page_size: options.pageSize } : {}),
      ...(options.reverse ? { reverse: 1 } : {}),
    },
  });

  if (options.json) {
    printJson(clients);
    return;
  }

  printTable(clients, [
    { key: "id", title: "ID" },
    { key: "name", title: "Name" },
    { key: "short_name", title: "Short Name" },
    { key: "contact_person", title: "Contact" },
    { key: "email", title: "Email" },
    { key: "currency", title: "Currency" },
  ]);
}
