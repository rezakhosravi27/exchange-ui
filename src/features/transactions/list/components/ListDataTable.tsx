import listViewModel from '../view-models/listViewModel';
import type { PaginationState } from '@tanstack/react-table';
import type { tradeTransactionItemSchema } from '../schema/tradeTransactionItem.schema';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { TradeTransactionItem } from '../types/tradeTransactionItem.type';
import type { Dispatch, SetStateAction } from 'react';
import { DataTable } from '@/components/composite';

type ListDataTableProps = {
  filters: FiltersFormType;
  pagination: PaginationState;
  setPagination: Dispatch<SetStateAction<PaginationState>>;
  onSelectEdit?: (transaction: TradeTransactionItem) => void;
  onSelectDelete?: (transaction: TradeTransactionItem) => void;
};

const ListDataTable = ({
  filters,
  pagination,
  setPagination,
  onSelectEdit,
  onSelectDelete,
}: ListDataTableProps) => {
  const { table, transactionsResponse } = listViewModel({
    filters,
    pagination,
    setPagination,
    onSelectEdit,
    onSelectDelete,
  });

  return (
    <DataTable<typeof tradeTransactionItemSchema>
      table={table}
      loading={transactionsResponse.isLoading}
    />
  );
};

export default ListDataTable;
