import { type Dataset, datasetSchema } from "@pflanzen-nah/shared";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { API_URL, DATA_MODE } from "./env";

export async function fetchDataset(signal?: AbortSignal): Promise<Dataset> {
  const url =
    DATA_MODE === "static"
      ? `${import.meta.env.BASE_URL}data/dataset.json`
      : `${API_URL}/api/dataset`;
  const response = await fetch(url, { signal, headers: { accept: "application/json" } });
  if (!response.ok) {
    throw new Error(`Datensatz konnte nicht geladen werden (HTTP ${response.status}).`);
  }
  const json = await response.json();
  return datasetSchema.parse(json);
}

export const datasetQueryOptions = queryOptions({
  queryKey: ["dataset"],
  queryFn: ({ signal }) => fetchDataset(signal),
  staleTime: 5 * 60 * 1000,
});

export function useDataset() {
  return useQuery(datasetQueryOptions);
}

export function usePlant(slug: string | undefined) {
  const query = useDataset();
  return {
    ...query,
    plant: slug ? query.data?.plants.find((entry) => entry.slug === slug) : undefined,
  };
}
