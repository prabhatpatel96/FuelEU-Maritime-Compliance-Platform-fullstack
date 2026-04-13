import type { RouteRepository } from "../../../core/ports/RouteRepository";
import type { Route } from "../../../core/domain/Route";
import type { PoolMember } from "../../../core/domain/Pool";
import { pool } from "../../../infrastructure/db/db";

const TARGET = 89.3368;
const ENERGY_FACTOR = 41000;

// ✅ DB Row Type (correct placement)
type RouteRow = {
  route_id: string;
  vessel_type: string;
  fuel_type: string;
  year: number;
  ghg_intensity: number;
  fuel_consumption: number;
  distance: number;
  total_emissions: number;
  is_baseline: boolean;
};

export class RouteRepositoryPg implements RouteRepository {

  // ✅ GET ALL ROUTES
  async getAllRoutes(): Promise<Route[]> {
    const res = await pool.query<RouteRow>("SELECT * FROM routes");

    return res.rows.map((r:RouteRow) => ({
      routeId: r.route_id,
      vesselType: r.vessel_type,
      fuelType: r.fuel_type,
      year: r.year,
      ghgIntensity: r.ghg_intensity,
      fuelConsumption: r.fuel_consumption,
      distance: r.distance,
      totalEmissions: r.total_emissions,
      isBaseline: r.is_baseline,
    }));
  }

  // ✅ SET BASELINE
  async setBaseline(routeId: string): Promise<void> {
    await pool.query("UPDATE routes SET is_baseline = false");

    await pool.query(
      "UPDATE routes SET is_baseline = true WHERE route_id = $1",
      [routeId]
    );
  }

  // ✅ GET BASELINE
  async getBaseline(): Promise<Route> {
    const res = await pool.query<RouteRow>(
      "SELECT * FROM routes WHERE is_baseline = true LIMIT 1"
    );

    if (res.rows.length === 0) {
      throw new Error("No baseline set");
    }

    const r = res.rows[0];

    return {
      routeId: r.route_id,
      vesselType: r.vessel_type,
      fuelType: r.fuel_type,
      year: r.year,
      ghgIntensity: r.ghg_intensity,
      fuelConsumption: r.fuel_consumption,
      distance: r.distance,
      totalEmissions: r.total_emissions,
      isBaseline: r.is_baseline,
    };
  }

  // ✅ COMPUTE CB (NOW FROM DB)
  async computeCB(shipId: string, year: number): Promise<number> {
    const res = await pool.query<RouteRow>(
      "SELECT * FROM routes WHERE route_id = $1",
      [shipId]
    );

    if (res.rows.length === 0) {
      throw new Error("Route not found");
    }

    const r = res.rows[0];

    const energy = r.fuel_consumption * ENERGY_FACTOR;

    return (TARGET - r.ghg_intensity) * energy;
  }

  // ✅ ADJUSTED CB (simple mock logic still acceptable)
  async getAdjustedCB(): Promise<PoolMember[]> {
    const routes = await this.getAllRoutes();

    return routes.map((r) => ({
      shipId: r.routeId,
      cb_before: (TARGET - r.ghgIntensity) * r.fuelConsumption,
      cb_after: (TARGET - r.ghgIntensity) * r.fuelConsumption,
    }));
  }
}