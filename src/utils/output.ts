import Table from "cli-table3";

export function printJson(data: unknown): void {
  console.log(JSON.stringify(data, null, 2));
}

export function printTable<T extends Record<string, unknown>>(
  items: T[],
  columns: Array<{ key: keyof T; title: string }>,
): void {
  const table = new Table({
    head: columns.map((column) => column.title),
    style: { head: ["cyan"] },
    wordWrap: true,
  });

  for (const item of items) {
    table.push(
      columns.map((column) => {
        const value = item[column.key];
        if (value === null || value === undefined) {
          return "";
        }

        if (typeof value === "object") {
          return JSON.stringify(value);
        }

        return String(value);
      }),
    );
  }

  console.log(table.toString());
}
