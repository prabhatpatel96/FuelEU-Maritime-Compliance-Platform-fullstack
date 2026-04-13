import { Router } from "express";
import { BankSurplus } from "../../../core/application/BankSurplus";
import { ApplyBanked } from "../../../core/application/ApplyBanked";

const router = Router();

const bank = new BankSurplus();
const apply = new ApplyBanked();

router.post("/bank", async (req, res) => {
  const { shipId, amount } = req.body;
  await bank.execute(shipId, amount);
  res.json({ message: "Banked successfully" });
});

router.post("/apply", async (req, res) => {
  const { shipId, amount } = req.body;
  const result = await apply.execute(shipId, amount);
  res.json(result);
});

export default router;