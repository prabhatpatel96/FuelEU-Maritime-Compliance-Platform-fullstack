import { Pool } from "pg";

export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "fuel_eu",
  password: "5432", // replace this
  port: 5432,
});