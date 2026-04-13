import type { Pool, PoolMember } from "../domain/Pool";

export class CreatePool {
  execute(members: PoolMember[]): Pool {
    const total = members.reduce((sum, m) => sum + m.cb_before, 0);

    if (total < 0) {
      throw new Error("Pool invalid: total CB < 0");
    }

    // Split
    const surplus = members.filter((m) => m.cb_before > 0);
    const deficit = members.filter((m) => m.cb_before < 0);

    // Greedy redistribution
    for (let d of deficit) {
      let needed = -d.cb_before;

      for (let s of surplus) {
        if (needed <= 0) break;

        const transfer = Math.min(s.cb_before, needed);

        s.cb_before -= transfer;
        d.cb_before += transfer;
        needed -= transfer;
      }
    }

    // Final validation
    for (let m of members) {
      if (m.cb_before < 0) {
        throw new Error("Deficit ship still negative after pooling");
      }
    }

    return {
      members: members.map((m) => ({
        shipId: m.shipId,
        cb_before: m.cb_before,
        cb_after: m.cb_before,
      })),
      total_cb: total,
    };
  }
}