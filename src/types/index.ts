export interface UrlConfig {
  name: string;
  skip?: boolean;
  urls?: string[];
}

export type YamlConfig = UrlConfig[];
