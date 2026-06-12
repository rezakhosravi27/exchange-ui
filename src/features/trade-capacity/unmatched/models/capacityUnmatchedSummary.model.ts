import type { CapacityUnmatchedSummaryAPIResponseType } from '../types/capacityUnmatchedSummaryAPIResponse.type';
import type { CapacityUnmatchedSummaryType } from '../types/capacityUnmatchedSummary.type';

export const mapCapacityUnmatchedSummaryApiToModel = (
  apiResponse: CapacityUnmatchedSummaryAPIResponseType,
): CapacityUnmatchedSummaryType => ({
  from: apiResponse.data.summary.from,
  to: apiResponse.data.summary.to,
  days: apiResponse.data.summary.days ?? 0,
  sumBuyRemainingIrt: apiResponse.data.summary.sum_buy_remaining_irt ?? 0,
  sumSellRemainingIrt: apiResponse.data.summary.sum_sell_remaining_irt ?? 0,
  sumNetUnmatchedIrt: apiResponse.data.summary.sum_net_unmatched_irt ?? 0,
});
