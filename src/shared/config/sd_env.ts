export type sd_DataSource = 'mock' | 'pocketbase';

const sd_source = (import.meta.env.VITE_SD_DATA_SOURCE as sd_DataSource | undefined) ?? 'mock';

export const sd_env = {
  sd_dataSource: sd_source,
  sd_pocketbaseUrl: import.meta.env.VITE_SD_POCKETBASE_URL ?? 'http://127.0.0.1:8090',
};

