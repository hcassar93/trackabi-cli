import chalk from "chalk";
import inquirer from "inquirer";
import {
  getActiveProfileName,
  getDefaultBaseUrl,
  saveProfile,
} from "../utils/config.js";

interface SetupOptions {
  profile?: string;
}

export async function setupCommand(options: SetupOptions): Promise<void> {
  const activeProfile = getActiveProfileName();
  const defaultProfile = options.profile ?? activeProfile ?? "default";

  const answers = await inquirer.prompt<{
    profileName: string;
    apiKey: string;
    baseUrl: string;
  }>([
    {
      type: "input",
      name: "profileName",
      message: "Profile name:",
      default: defaultProfile,
      validate(value: string) {
        return value.trim().length > 0 || "Profile name is required.";
      },
    },
    {
      type: "password",
      name: "apiKey",
      message: "Trackabi API key:",
      mask: "*",
      validate(value: string) {
        return value.trim().length > 0 || "API key is required.";
      },
    },
    {
      type: "input",
      name: "baseUrl",
      message: "API base URL:",
      default: getDefaultBaseUrl(),
      validate(value: string) {
        if (!value.startsWith("http://") && !value.startsWith("https://")) {
          return "Base URL must start with http:// or https://";
        }

        return true;
      },
    },
  ]);

  saveProfile(answers.profileName.trim(), {
    apiKey: answers.apiKey.trim(),
    baseUrl: answers.baseUrl.trim().replace(/\/+$/, ""),
  });

  console.log(chalk.green(`Saved profile "${answers.profileName}".`));
  console.log(chalk.cyan("Run `trackabi-cli company` to verify your API key."));
}
