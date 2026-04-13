import type { Route } from "../domain/Route";
import type { Comparison } from "../domain/Comparison";
import type { ComplianceBalance } from "../domain/Compliance";
import type { Pool, PoolMember } from "../domain/Pool";


export interface RouteService {
  getRoutes(): Promise<Route[]>;
  setBaseline(routeId: string): Promise<void>;
  getComparison(): Promise<Comparison[]>;

  getCompliance(year: number): Promise<ComplianceBalance>;
  bank(amount: number): Promise<void>;
  apply(amount: number): Promise<ComplianceBalance>;
  getAdjustedCB(): Promise<PoolMember[]>;
  createPool(members: PoolMember[]): Promise<Pool>;
}