#!/usr/bin/env node

import chalk from "chalk";
import { createCli } from "./cli.js";

async function main(): Promise<void> {
  const program = createCli();
  await program.parseAsync(process.argv);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Unknown error";
  console.error(chalk.red(`Error: ${message}`));
  process.exitCode = 1;
});
