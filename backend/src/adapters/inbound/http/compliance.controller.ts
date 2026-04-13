import { Router } from "express";
import { GetCompliance } from "../../../core/application/GetCompliance";
import { RouteRepositoryPg } from "../../outbound/postgres/RouteRepositoryPg";

const router = Router();

const repo = new RouteRepositoryPg();
const getCompliance = new GetCompliance(repo);

router.get("/cb", async (req, res) => {
  const { shipId, year } = req.query;

  const result = await getCompliance.execute(
    shipId as string,
    Number(year)
  );

  res.json(result);
});

export default router;