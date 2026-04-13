import type { RouteRepository } from "../ports/RouteRepository";

export class GetCompliance {
  constructor(private repo: RouteRepository) {}

  async execute(shipId: string, year: number) {
    const cb = await this.repo.computeCB(shipId, year);

    return {
      shipId,
      year,
      cb,
    };
  }
}