export const DATA_MODE = import.meta.env.VITE_DATA_MODE ?? "api";
export const API_URL = import.meta.env.VITE_API_URL ?? "";
export const BASE_URL = import.meta.env.BASE_URL;
export const IS_DEV = import.meta.env.DEV;

export const DOCS_URL =
  import.meta.env.VITE_DOCS_URL ?? (IS_DEV ? "http://localhost:3002/docs/" : `${BASE_URL}docs/`);

export function assetUrl(path: string): string {
  return `${BASE_URL}${path.replace(/^\/+/, "")}`;
}
