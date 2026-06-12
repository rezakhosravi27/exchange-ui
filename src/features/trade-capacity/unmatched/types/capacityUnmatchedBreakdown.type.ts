export type CapacityUnmatchedBreakdownItem = {
  label: string;
  buyRemainingIrt: number;
  sellRemainingIrt: number;
  netUnmatchedIrt: number;
  raw: Record<string, unknown>;
};

export type CapacityUnmatchedBreakdown = {
  byCurrency: CapacityUnmatchedBreakdownItem[];
  urgent: CapacityUnmatchedBreakdownItem[];
};
