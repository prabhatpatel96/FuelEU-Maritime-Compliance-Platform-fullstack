import request from "supertest";
import express from "express";
import routesRouter from "../adapters/inbound/http/routes.controller";
import { RouteRepositoryPg } from "../adapters/outbound/postgres/RouteRepositoryPg";

// 🔥 MOCK DB CALLS
jest.spyOn(RouteRepositoryPg.prototype, "getAllRoutes").mockResolvedValue([
  {
    routeId: "R001",
    vesselType: "Container",
    fuelType: "HFO",
    year: 2024,
    ghgIntensity: 91,
    fuelConsumption: 5000,
    distance: 12000,
    totalEmissions: 4500,
    isBaseline: true,
  },
]);

const app = express();
app.use(express.json());
app.use("/routes", routesRouter);

test("GET /routes should return routes", async () => {
  const res = await request(app).get("/routes");

  expect(res.status).toBe(200);
  expect(res.body.length).toBeGreaterThan(0);
});