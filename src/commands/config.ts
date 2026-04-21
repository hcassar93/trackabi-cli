import chalk from "chalk";
import inquirer from "inquirer";
import {
  deleteProfile,
  getActiveProfileName,
  getProfile,
  getProfiles,
  maskApiKey,
  setActiveProfile,
} from "../utils/config.js";
import { printJson } from "../utils/output.js";

interface ConfigOptions {
  profile?: string;
  json?: boolean;
}

interface ProfilesOptions {
  list?: boolean;
  switch?: boolean;
  delete?: string;
}

export function configCommand(options: ConfigOptions): void {
  const profileName = options.profile ?? getActiveProfileName();
  const profile = getProfile(profileName);
  const payload = {
    profile: profileName,
    baseUrl: profile.baseUrl,
    apiKey: maskApiKey(profile.apiKey),
    activeProfile: getActiveProfileName(),
  };

  if (options.json) {
    printJson(payload);
    return;
  }

  console.log(chalk.cyan("Trackabi CLI Configuration"));
  console.log(`Profile:       ${payload.profile}`);
  console.log(`Active:        ${payload.activeProfile === profileName ? "yes" : "no"}`);
  console.log(`Base URL:      ${payload.baseUrl}`);
  console.log(`API key:       ${payload.apiKey}`);
}

export async function profilesCommand(options: ProfilesOptions): Promise<void> {
  const profileNames = Object.keys(getProfiles());

  if (options.list) {
    if (profileNames.length === 0) {
      console.log(chalk.yellow("No profiles found. Run `trackabi-cli setup`."));
      return;
    }

    const activeProfile = getActiveProfileName();
    for (const name of profileNames) {
      const marker = name === activeProfile ? "*" : " ";
      console.log(`${marker} ${name}`);
    }
    return;
  }

  if (options.delete) {
    deleteProfile(options.delete);
    console.log(chalk.green(`Deleted profile "${options.delete}".`));
    return;
  }

  if (options.switch) {
    if (profileNames.length === 0) {
      throw new Error("No profiles available. Run `trackabi-cli setup` first.");
    }

    const answer = await inquirer.prompt<{ profileName: string }>([
      {
        type: "list",
        name: "profileName",
        message: "Select active profile:",
        choices: profileNames,
        default: getActiveProfileName(),
      },
    ]);

    setActiveProfile(answer.profileName);
    console.log(chalk.green(`Active profile set to "${answer.profileName}".`));
    return;
  }

  console.log(
    chalk.yellow("Use one of: --list, --switch, or --delete <profile-name>."),
  );
}
