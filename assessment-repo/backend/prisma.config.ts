import { defineConfig } from "prisma/config";

import "dotenv/config";

export default defineConfig({
  schema: "./prisma/schema.prisma",
  datasource: {
    url: process.env.DATABASE_URL || "", // Will pull from your .env file
  },
});
