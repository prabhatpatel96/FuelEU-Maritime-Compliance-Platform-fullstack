import type { Route } from "../domain/Route";
import type { RouteRepository } from "../ports/RouteRepository";

export class GetRoutes {
  constructor(private repo: RouteRepository) {}

  async execute(): Promise<Route[]> {
    return this.repo.getAllRoutes();
  }
}