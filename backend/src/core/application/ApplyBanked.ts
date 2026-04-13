import { bankStore } from "../../shared/bankStore";

export class ApplyBanked {
  async execute(shipId: string, amount: number) {
    const available = bankStore[shipId] || 0;

    if (amount > available) {
      throw new Error("Not enough banked amount");
    }

    bankStore[shipId] -= amount;

    return {
      shipId,
      applied: amount,
      remaining: bankStore[shipId],
    };
  }
}