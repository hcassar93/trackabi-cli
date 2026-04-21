import { Command } from "commander";
import { clientsCommand } from "./commands/clients.js";
import { companyCommand } from "./commands/company.js";
import { configCommand, profilesCommand } from "./commands/config.js";
import { membersCommand } from "./commands/members.js";
import { projectTasksCommand, projectsCommand } from "./commands/projects.js";
import { setupCommand } from "./commands/setup.js";
import { timeEntriesCommand } from "./commands/timeEntries.js";

function addListOptions(command: Command): Command {
  return command
    .option("-p, --profile <name>", "Profile name")
    .option("--page <number>", "Page number", parseNumber)
    .option("--page-size <number>", "Page size", parseNumber)
    .option("--reverse", "Reverse sorting order")
    .option("--json", "Output raw JSON");
}

function parseNumber(value: string): number {
  const num = Number(value);
  if (!Number.isInteger(num) || num <= 0) {
    throw new Error(`Invalid positive integer: "${value}"`);
  }

  return num;
}

export function createCli(): Command {
  const program = new Command();

  program
    .name("trackabi-cli")
    .description("CLI for Trackabi API")
    .version("0.1.0");

  program
    .command("setup")
    .description("Configure Trackabi API credentials for a profile")
    .option("-p, --profile <name>", "Profile name")
    .action(setupCommand);

  program
    .command("config")
    .description("Show active configuration")
    .option("-p, --profile <name>", "Profile name")
    .option("--json", "Output as JSON")
    .action(configCommand);

  program
    .command("profiles")
    .description("Manage saved profiles")
    .option("--list", "List profiles")
    .option("--switch", "Switch active profile")
    .option("--delete <name>", "Delete a profile")
    .action(profilesCommand);

  program
    .command("company")
    .description("Get company profile")
    .option("-p, --profile <name>", "Profile name")
    .option("--json", "Output as JSON")
    .action(companyCommand);

  addListOptions(
    program.command("members").description("List company members (users)"),
  ).action(membersCommand);

  addListOptions(program.command("clients").description("List clients")).action(
    clientsCommand,
  );

  addListOptions(program.command("projects").description("List projects")).action(
    projectsCommand,
  );

  program
    .command("project-tasks")
    .description("List tasks for a project")
    .argument("<project-id>", "Project ID")
    .option("-p, --profile <name>", "Profile name")
    .option("--json", "Output as JSON")
    .action(projectTasksCommand);

  addListOptions(
    program.command("time-entries").description("List time entries"),
  ).action(timeEntriesCommand);

  return program;
}
