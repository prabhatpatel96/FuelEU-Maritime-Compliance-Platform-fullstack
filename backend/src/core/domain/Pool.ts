export interface PoolMember {
  shipId: string;
  cb_before: number;
  cb_after: number;
}

export interface Pool {
  members: PoolMember[];
  total_cb: number;
}