import { AppDataSource } from "../src/config/ormconfig";

export default async () => {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();

  await AppDataSource.runMigrations();
};
