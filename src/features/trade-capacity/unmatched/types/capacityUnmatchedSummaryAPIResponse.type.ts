export type CapacityUnmatchedSummaryAPIResponseType = {
  message: string;
  data: {
    summary: {
      from: string;
      to: string;
      days: number;
      sum_buy_remaining_irt: number | null;
      sum_sell_remaining_irt: number | null;
      sum_net_unmatched_irt: number | null;
    };
  };
};
