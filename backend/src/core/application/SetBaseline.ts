import type { RouteRepository } from "../ports/RouteRepository";

export class SetBaseline {
  constructor(private repo: RouteRepository) {}

  async execute(routeId: string): Promise<void> {
    return this.repo.setBaseline(routeId);
  }
}