import { useEffect, useState } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useGetDeletedUsers } from '../services/getDeletedUsers';
import useListTableColumns from '../hooks/useListTableColumns';
import type { PaginationState } from '@tanstack/react-table';
import type { UserType } from '../../../shared/types/user.type';

type ListViewModelProps = {
  setRestoreConfirmDialogOpen: (open: boolean) => void;
  handleSelectedItem: (user: UserType) => void;
};

const listViewModel = ({
  handleSelectedItem,
  setRestoreConfirmDialogOpen,
}: ListViewModelProps) => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const deletedUsersResponse = useGetDeletedUsers(pagination);

  useEffect(() => {
    if (deletedUsersResponse.data?.pagination) {
      setPagination({
        pageIndex: deletedUsersResponse.data.pagination.current_page - 1,
        pageSize: deletedUsersResponse.data.pagination.per_page,
      });
    }
  }, [deletedUsersResponse.data?.pagination]);

  const onSelectRestoreOption = (row: UserType) => {
    setRestoreConfirmDialogOpen(true);
    handleSelectedItem(row);
  };

  const { columns } = useListTableColumns({
    onSelectRestoreOption,
  });

  const table = useReactTable({
    data: deletedUsersResponse.data?.data || [],
    columns,
    pageCount: deletedUsersResponse.data?.pagination?.total_pages || -1,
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

  return { deletedUsersResponse, table };
};

export default listViewModel;
