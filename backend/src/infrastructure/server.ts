import express from "express";
import cors from "cors";
import routesRouter from "../adapters/inbound/http/routes.controller";
import complianceRouter from "../adapters/inbound/http/compliance.controller";
import bankingRouter from "../adapters/inbound/http/banking.controller";
import poolRouter from "../adapters/inbound/http/pool.controller";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/routes", routesRouter);
app.use("/compliance", complianceRouter);
app.use("/banking", bankingRouter);
app.use("/pools", poolRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});