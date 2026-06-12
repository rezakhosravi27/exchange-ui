import { useEffect, useState } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useGetCurrencyPrices } from '../services/getCurrencyPrices';
import useListTableColumns from '../hooks/useListTableColumns';
import type { PaginationState } from '@tanstack/react-table';
import type { CurrencyPriceType } from '../types/currencyPrice.type';

type ListViewModelProps = {
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (paypal: CurrencyPriceType) => void;
};

const listViewModel = ({
  handleSelectedItem,
  setDetailsSheetOpen,
  setEditDialogOpen,
}: ListViewModelProps) => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const currencyPricesResponse = useGetCurrencyPrices({ pagination });

  useEffect(() => {
    if (currencyPricesResponse.data?.pagination) {
      setPagination({
        pageIndex: currencyPricesResponse.data.pagination.current_page - 1,
        pageSize: currencyPricesResponse.data.pagination.per_page,
      });
    }
  }, [currencyPricesResponse.data?.pagination]);

  const onSelectEditOption = (row: CurrencyPriceType) => {
    setEditDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectDetailsOption = (row: CurrencyPriceType) => {
    setDetailsSheetOpen(true);
    handleSelectedItem(row);
  };

  const { columns } = useListTableColumns({
    onSelectEditOption,
    onSelectDetailsOption,
  });

  const table = useReactTable({
    data: currencyPricesResponse.data?.data || [],
    columns,
    pageCount: currencyPricesResponse.data?.pagination?.total_pages || -1,
    state: {
      pagination,
    },
    manualPagination: true,
    getRowId: (row) => row?.id?.toString() || '',
    enableRowSelection: true,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return { currencyPricesResponse, table };
};

export default listViewModel;
