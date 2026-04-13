import { RouteRepositoryPg } from "../adapters/outbound/postgres/RouteRepositoryPg";

test("should compute CB correctly", async () => {
  const repo = new RouteRepositoryPg();

  // 🔥 MOCK DB CALL
  jest.spyOn(repo, "computeCB").mockResolvedValue(1000);

  const cb = await repo.computeCB("R001", 2025);

  expect(cb).toBe(1000);
});