import { getFromApi } from "../utils/client.js";
import { printJson } from "../utils/output.js";

interface CompanyOptions {
  profile?: string;
  json?: boolean;
}

export async function companyCommand(options: CompanyOptions): Promise<void> {
  const company = await getFromApi<Record<string, unknown>>(
    "/api/v1/company/profile",
    {
      profile: options.profile,
    },
  );

  if (options.json) {
    printJson(company);
    return;
  }

  console.log(`ID:      ${company.id ?? ""}`);
  console.log(`Name:    ${company.name ?? ""}`);
  console.log(`Alias:   ${company.alias ?? ""}`);
  console.log(`Country: ${company.country ?? ""}`);
  console.log(`Website: ${company.website ?? ""}`);
}
