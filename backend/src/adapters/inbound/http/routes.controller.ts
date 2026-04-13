import { Router } from "express";
import { GetRoutes } from "../../../core/application/GetRoutes";
import { SetBaseline } from "../../../core/application/SetBaseline";
import { RouteRepositoryPg } from "../../outbound/postgres/RouteRepositoryPg";
import { GetComparison } from "../../../core/application/GetComparison";

const router = Router();

const repo = new RouteRepositoryPg();
const getRoutes = new GetRoutes(repo);
const setBaseline = new SetBaseline(repo);
const getComparison = new GetComparison(repo);

router.get("/", async (req, res) => {
  const data = await getRoutes.execute();
  res.json(data);
});

router.post("/:routeId/baseline", async (req, res) => {
  const { routeId } = req.params;
  await setBaseline.execute(routeId);
  res.json({ message: "Baseline updated" });
});

router.get("/comparison", async (req, res) => {
  const data = await getComparison.execute();
  res.json(data);
});
export default router;