export interface TrackabiProfile {
  apiKey: string;
  baseUrl: string;
}

export interface TrackabiConfig {
  activeProfile: string;
  profiles: Record<string, TrackabiProfile>;
}

export interface ListQuery {
  page?: number;
  pageSize?: number;
  reverse?: boolean;
}
