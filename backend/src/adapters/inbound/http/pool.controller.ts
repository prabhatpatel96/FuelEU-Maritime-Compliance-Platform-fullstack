import { Router } from "express";
import { RouteRepositoryPg } from "../../outbound/postgres/RouteRepositoryPg";
import { CreatePool } from "../../../core/application/CreatePool";

const router = Router();

const repo = new RouteRepositoryPg();
const createPool = new CreatePool();

router.get("/adjusted-cb", async (req, res) => {
  const data = await repo.getAdjustedCB();
  res.json(data);
});

router.post("/", async (req, res) => {
  try {
    const { members } = req.body;
    const result = createPool.execute(members);
    res.json(result);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

export default router;