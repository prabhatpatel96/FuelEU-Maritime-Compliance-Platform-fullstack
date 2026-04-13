import { bankStore } from "../../shared/bankStore";

export class BankSurplus {
  async execute(shipId: string, amount: number) {
    if (amount <= 0) {
      throw new Error("Cannot bank non-positive CB");
    }

    bankStore[shipId] = (bankStore[shipId] || 0) + amount;
  }
}