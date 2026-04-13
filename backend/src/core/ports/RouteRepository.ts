import type { Route } from "../domain/Route";
import type { PoolMember } from "../domain/Pool";

export interface RouteRepository {
  getAllRoutes(): Promise<Route[]>;
  setBaseline(routeId: string): Promise<void>;
  getBaseline(): Promise<Route>;
  computeCB(shipId: string, year: number): Promise<number>;
  getAdjustedCB(): Promise<PoolMember[]>;
}