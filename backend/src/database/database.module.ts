import { Module } from "@nestjs/common";
import { Pool } from "pg";

const poolProvider = {
  provide: "DB_POOL",
  useFactory: () => {
    return new Pool({
      connectionString: process.env.DATABASE_URL
    });
  }
};

@Module({
  providers: [poolProvider],
  exports: [poolProvider]
})
export class DatabaseModule {}
