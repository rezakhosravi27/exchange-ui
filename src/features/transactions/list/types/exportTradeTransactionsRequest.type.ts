import type { PaginationState } from '@tanstack/react-table';
import type { FiltersFormType } from './filtersForm.type';

export type ExportTradeTransactionsRequestType = {
  pagination: PaginationState;
  filters: FiltersFormType;
};
