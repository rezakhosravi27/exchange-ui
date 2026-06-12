import { useEffect, useState } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useGetUsers } from '../services/getUsers';
import useListTableColumns from '../hooks/useListTableColumns';
import type { PaginationState } from '@tanstack/react-table';
import type { UserType } from '../../../shared/types/user.type';

type ListViewModelProps = {
  setDeleteConfirmDialogOpen: (open: boolean) => void;
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (user: UserType) => void;
};

const listViewModel = ({
  handleSelectedItem,
  setDeleteConfirmDialogOpen,
  setDetailsSheetOpen,
  setEditDialogOpen,
}: ListViewModelProps) => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const usersResponse = useGetUsers(pagination);

  useEffect(() => {
    if (usersResponse.data?.pagination) {
      setPagination({
        pageIndex: usersResponse.data.pagination.current_page - 1,
        pageSize: usersResponse.data.pagination.per_page,
      });
    }
  }, [usersResponse.data?.pagination]);

  const onSelectDeleteOption = (row: UserType) => {
    setDeleteConfirmDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectEditOption = (row: UserType) => {
    setEditDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectDetailsOption = (row: UserType) => {
    setDetailsSheetOpen(true);
    handleSelectedItem(row);
  };

  const { columns } = useListTableColumns({
    onSelectDeleteOption,
    onSelectEditOption,
    onSelectDetailsOption,
  });

  const table = useReactTable({
    data: usersResponse.data?.data || [],
    columns,
    pageCount: usersResponse.data?.pagination?.total_pages || -1,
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

  return { usersResponse, table };
};

export default listViewModel;
