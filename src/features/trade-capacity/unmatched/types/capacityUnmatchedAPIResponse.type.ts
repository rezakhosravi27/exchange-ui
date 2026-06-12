export type CapacityUnmatchedAPIResponseType = {
  message: string;
  data: {
    date: string;
    total_buy_remaining_irt: number;
    total_sell_remaining_irt: number;
    net_unmatched_irt: number;
    breakdown: {
      by_currency: Array<Record<string, unknown>>;
      urgent: Array<Record<string, unknown>>;
    };
    generated_at: string;
  };
};
