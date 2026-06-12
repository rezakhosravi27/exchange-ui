import listViewModel from '../view-models/listViewModel';
import type { PaginationState } from '@tanstack/react-table';
import { oldTradeTransactionItemSchema } from '../schema/oldTradeTransactionItem.schema';
import type { OldFiltersFormType } from '../types/filtersForm.type';
import type { Dispatch, SetStateAction } from 'react';
import { DataTable } from '@/components/composite';

type ListDataTableProps = {
  filters: OldFiltersFormType;
  pagination: PaginationState;
  setPagination: Dispatch<SetStateAction<PaginationState>>;
};

const ListDataTable = ({
  filters,
  pagination,
  setPagination,
}: ListDataTableProps) => {
  const { table, transactionsResponse } = listViewModel({
    filters,
    pagination,
    setPagination,
  });

  return (
    <DataTable<typeof oldTradeTransactionItemSchema>
      table={table}
      loading={transactionsResponse.isLoading}
    />
  );
};

export default ListDataTable;
