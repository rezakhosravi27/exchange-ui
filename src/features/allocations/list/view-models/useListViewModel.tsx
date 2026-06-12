import { useEffect, useMemo, useState } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import useListTableColumns from '../hooks/useListTableColumns';
import { useGetTradeAllocations } from '../services/getTradeAllocations';
import type { PaginationState } from '@tanstack/react-table';
import type { TradeAllocationListQuery } from '../types/tradeAllocationListQuery.type';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { z } from 'zod';
import type { tradeAllocationItemSchema } from '../schema/tradeAllocationItem.schema';

const useListViewModel = () => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [filters, setFilters] = useState<Partial<TradeAllocationListQuery>>({
    include_accounts: true,
  });
  const [isDetailsSheetOpen, setIsDetailsSheetOpen] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<z.infer<
    typeof tradeAllocationItemSchema
  > | null>(null);

  const memoizedFilters = useMemo(() => filters, [filters]);

  const tradeAllocationsResponse = useGetTradeAllocations({
    pagination,
    filters: memoizedFilters,
  });

  useEffect(() => {
    const serverPagination = tradeAllocationsResponse.data?.pagination;
    if (!serverPagination) return;

    setPagination((prev) => {
      const nextPageIndex = serverPagination.current_page - 1;
      const nextPageSize = serverPagination.per_page;

      if (prev.pageIndex === nextPageIndex && prev.pageSize === nextPageSize) {
        return prev;
      }

      return {
        pageIndex: nextPageIndex,
        pageSize: nextPageSize,
      };
    });
  }, [tradeAllocationsResponse.data?.pagination]);

  const applyFilters = (formFilters: FiltersFormType) => {
    setFilters({
      date: formFilters.date || undefined,
      transaction_id: formFilters.transaction_id || undefined,
      include_accounts: formFilters.include_accounts,
    });
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };
  const handleSelectedItem = (row: z.infer<typeof tradeAllocationItemSchema>) =>
    setSelectedItem(row);

  const onSelectDetailsOption = (
    row: z.infer<typeof tradeAllocationItemSchema>,
  ) => {
    setIsDetailsSheetOpen(true);
    handleSelectedItem(row);
  };

  const { columns } = useListTableColumns({ onSelectDetailsOption });

  const table = useReactTable({
    data: tradeAllocationsResponse.data?.data ?? [],
    columns,
    pageCount: tradeAllocationsResponse.data?.pagination?.total_pages ?? -1,
    state: {
      pagination,
    },
    manualPagination: true,
    getRowId: (row) => row?.id?.toString() ?? '',
    enableRowSelection: false,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return {
    table,
    tradeAllocationsResponse,
    applyFilters,
    isDetailsSheetOpen,
    selectedItem,
    setIsDetailsSheetOpen,
  };
};

export default useListViewModel;
