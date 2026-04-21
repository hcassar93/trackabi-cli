import axios, { AxiosError } from "axios";
import { getProfile } from "./config.js";

export interface RequestOptions {
  profile?: string | undefined;
  query?: Record<string, string | number> | undefined;
}

export async function getFromApi<T>(
  path: string,
  options?: RequestOptions,
): Promise<T> {
  const profile = getProfile(options?.profile);

  try {
    const response = await axios.get<T>(path, {
      baseURL: profile.baseUrl,
      headers: {
        Authorization: `Bearer ${profile.apiKey}`,
        Accept: "application/json",
      },
      params: options?.query,
      timeout: 30000,
    });

    return response.data;
  } catch (error) {
    throw formatApiError(error);
  }
}

function formatApiError(error: unknown): Error {
  if (!(error instanceof AxiosError)) {
    return error instanceof Error ? error : new Error("Unknown API error");
  }

  const status = error.response?.status;
  const data = error.response?.data;

  if (!status) {
    return new Error(`Unable to reach Trackabi API: ${error.message}`);
  }

  if (typeof data === "string" && data.length > 0) {
    return new Error(`Trackabi API ${status}: ${data}`);
  }

  if (data && typeof data === "object") {
    const message = (data as { message?: string }).message;
    if (message) {
      return new Error(`Trackabi API ${status}: ${message}`);
    }
    return new Error(`Trackabi API ${status}: ${JSON.stringify(data)}`);
  }

  return new Error(`Trackabi API ${status}: ${error.message}`);
}
