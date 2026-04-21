import Conf from "conf";
import type { TrackabiConfig, TrackabiProfile } from "../types.js";

const DEFAULT_PROFILE = "default";
const DEFAULT_BASE_URL = "https://api.trackabi.com";

const config = new Conf<TrackabiConfig>({
  projectName: "trackabi-cli",
  defaults: {
    activeProfile: DEFAULT_PROFILE,
    profiles: {},
  },
});

export function getDefaultBaseUrl(): string {
  return DEFAULT_BASE_URL;
}

export function getProfiles(): Record<string, TrackabiProfile> {
  return config.get("profiles");
}

export function getProfile(profileName?: string): TrackabiProfile {
  const name = profileName ?? config.get("activeProfile");
  const profiles = getProfiles();
  const profile = profiles[name];

  if (!profile) {
    throw new Error(
      `Profile "${name}" not found. Run "trackabi-cli setup" to create it.`,
    );
  }

  return profile;
}

export function getActiveProfileName(): string {
  return config.get("activeProfile");
}

export function saveProfile(
  profileName: string,
  profileData: TrackabiProfile,
  setActive = true,
): void {
  const profiles = getProfiles();
  profiles[profileName] = profileData;
  config.set("profiles", profiles);

  if (setActive) {
    config.set("activeProfile", profileName);
  }
}

export function setActiveProfile(profileName: string): void {
  const profiles = getProfiles();
  if (!profiles[profileName]) {
    throw new Error(`Profile "${profileName}" does not exist.`);
  }

  config.set("activeProfile", profileName);
}

export function deleteProfile(profileName: string): void {
  const profiles = getProfiles();
  if (!profiles[profileName]) {
    throw new Error(`Profile "${profileName}" does not exist.`);
  }

  delete profiles[profileName];
  config.set("profiles", profiles);

  const activeProfile = config.get("activeProfile");
  if (activeProfile === profileName) {
    const remainingProfiles = Object.keys(profiles);
    config.set("activeProfile", remainingProfiles[0] ?? DEFAULT_PROFILE);
  }
}

export function maskApiKey(apiKey: string): string {
  if (apiKey.length <= 8) {
    return "*".repeat(apiKey.length);
  }

  return `${apiKey.slice(0, 4)}...${apiKey.slice(-4)}`;
}
