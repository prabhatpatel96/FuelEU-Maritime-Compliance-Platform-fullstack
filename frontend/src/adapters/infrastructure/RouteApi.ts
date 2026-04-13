import { api } from "../../shared/api";
import type { Route } from "../../core/domain/Route";
import type { Comparison } from "../../core/domain/Comparison";
import type { ComplianceBalance } from "../../core/domain/Compliance";
import type { Pool, PoolMember } from "../../core/domain/Pool";
import type { RouteService } from "../../core/ports/RouteService";

// 🔥 FULL MOCK DATA

const MOCK_ROUTES: Route[] = [
  {
    routeId: "R001",
    vesselType: "Container",
    fuelType: "HFO",
    year: 2024,
    ghgIntensity: 91.0,
    fuelConsumption: 5000,
    distance: 12000,
    totalEmissions: 4500,
  },
  {
    routeId: "R002",
    vesselType: "BulkCarrier",
    fuelType: "LNG",
    year: 2024,
    ghgIntensity: 88.0,
    fuelConsumption: 4800,
    distance: 11500,
    totalEmissions: 4200,
  },
  {
    routeId: "R003",
    vesselType: "Tanker",
    fuelType: "MGO",
    year: 2024,
    ghgIntensity: 93.5,
    fuelConsumption: 5100,
    distance: 12500,
    totalEmissions: 4700,
  },
  {
    routeId: "R004",
    vesselType: "RoRo",
    fuelType: "HFO",
    year: 2025,
    ghgIntensity: 89.2,
    fuelConsumption: 4900,
    distance: 11800,
    totalEmissions: 4300,
  },
  {
    routeId: "R005",
    vesselType: "Container",
    fuelType: "LNG",
    year: 2025,
    ghgIntensity: 90.5,
    fuelConsumption: 4950,
    distance: 11900,
    totalEmissions: 4400,
  },
];

const TARGET = 89.3368;

// 🔥 Helper for comparison mock
function generateComparison(): Comparison[] {
  const baseline = MOCK_ROUTES[0];

  return MOCK_ROUTES.map((route) => {
    const percentDiff =
      ((route.ghgIntensity / baseline.ghgIntensity) - 1) * 100;

    return {
      routeId: route.routeId,
      ghgIntensity: route.ghgIntensity,
      baselineGhg: baseline.ghgIntensity, // ✅ FIX
      percentDiff,
      compliant: route.ghgIntensity <= TARGET,
    };
  });
}

export class RouteApi implements RouteService {

  // ✅ ROUTES
  async getRoutes(): Promise<Route[]> {
    try {
      const res = await api.get("/routes");
      return res.data;
    } catch {
      console.warn("⚠️ Using mock routes");
      return MOCK_ROUTES;
    }
  }

  // ✅ BASELINE
  async setBaseline(routeId: string): Promise<void> {
    try {
      await api.post(`/routes/${routeId}/baseline`);
    } catch {
      console.warn("⚠️ Mock baseline set");
    }
  }

  // ✅ COMPARISON
  async getComparison(): Promise<Comparison[]> {
    try {
      const res = await api.get("/routes/comparison");
      return res.data;
    } catch {
      console.warn("⚠️ Using mock comparison");
      return generateComparison();
    }
  }

  // ✅ COMPLIANCE
async getCompliance(year: number): Promise<ComplianceBalance> {
  try {
    const res = await api.get(`/compliance/cb?shipId=R001&year=${year}`);
    return res.data;
  } catch {
    console.warn("⚠️ Using mock compliance");
    return {
      year: year, // ✅ FIX (use input param)
      cb_before: 1200,
      applied: 0,
      cb_after: 1200,
    };
  }
}

  // ✅ BANK
  async bank(amount: number): Promise<void> {
    try {
      await api.post("/banking/bank", {
        shipId: "R001",
        amount,
      });
    } catch {
      console.warn("⚠️ Mock banking applied");
    }
  }

  // ✅ APPLY
async apply(amount: number): Promise<ComplianceBalance> {
  try {
    const res = await api.post("/banking/apply", {
      shipId: "R001",
      amount,
    });
    return res.data;
  } catch {
    console.warn("⚠️ Using mock apply");
    return {
      year: new Date().getFullYear(), // ✅ FIX
      cb_before: 1200,
      applied: amount,
      cb_after: 1200 - amount,
    };
  }
}

  // ✅ POOLING
  async getAdjustedCB(): Promise<PoolMember[]> {
    try {
      const res = await api.get("/pools/adjusted-cb");
      return res.data;
    } catch {
      console.warn("⚠️ Using mock pooling");
      return [
        { shipId: "R001", cb_before: 300, cb_after: 300 },
        { shipId: "R002", cb_before: -200, cb_after: -200 },
        { shipId: "R003", cb_before: 100, cb_after: 100 },
      ];
    }
  }

  // ✅ CREATE POOL
  async createPool(members: PoolMember[]): Promise<Pool> {
    try {
      const res = await api.post("/pools", { members });
      return res.data;
    } catch {
      console.warn("⚠️ Mock pool created");

      return {
        members,
      } as Pool;
    }
  }
}