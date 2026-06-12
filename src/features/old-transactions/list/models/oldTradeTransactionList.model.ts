import { mapOldTradeTransactionAPIToModel } from './oldTradeTransaction.model';
import type { OldTradeTransactionListAPI } from '../types/oldTradeTransactionListAPI.type';
import type { OldTradeTransactionList } from '../types/oldTradeTransactionList.type';

export const mapOldTradeTransactionListAPIToModel = (
  response: OldTradeTransactionListAPI,
): OldTradeTransactionList => ({
  data: response.data.map(mapOldTradeTransactionAPIToModel),
  pagination: response.meta,
});

