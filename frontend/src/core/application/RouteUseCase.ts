import type { RouteService } from "../ports/RouteService";
import type { Route } from "../domain/Route";
import type { Comparison } from "../domain/Comparison";
import type { ComplianceBalance } from "../domain/Compliance";
import type { Pool, PoolMember } from "../domain/Pool";

export class RouteUseCase {
  constructor(private routeService: RouteService) {}

  async getRoutes(): Promise<Route[]> {
    return this.routeService.getRoutes();
  }

  async setBaseline(routeId: string): Promise<void> {
    return this.routeService.setBaseline(routeId);
  }
  async getComparison(): Promise<Comparison[]> {
  return this.routeService.getComparison();
}
async getCompliance(year: number): Promise<ComplianceBalance> {
  return this.routeService.getCompliance(year);
}

async bank(amount: number): Promise<void> {
  return this.routeService.bank(amount);
}

async apply(amount: number): Promise<ComplianceBalance> {
  return this.routeService.apply(amount);
}

async getAdjustedCB(): Promise<PoolMember[]> {
  return this.routeService.getAdjustedCB();
}

async createPool(members: PoolMember[]): Promise<Pool> {
  return this.routeService.createPool(members);
}
}