import { useEffect, useState } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import useListTableColumns from '../hooks/useListTableColumns';
import { useGetActivityLogs } from '../services/getActivityLogs';
import type { PaginationState } from '@tanstack/react-table';

const useListViewModel = () => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const activityLogsResponse = useGetActivityLogs(pagination);

  useEffect(() => {
    if (activityLogsResponse.data?.pagination) {
      setPagination({
        pageIndex: activityLogsResponse.data.pagination.current_page - 1,
        pageSize: activityLogsResponse.data.pagination.per_page,
      });
    }
  }, [activityLogsResponse.data?.pagination]);

  const { columns } = useListTableColumns();

  const table = useReactTable({
    data: activityLogsResponse.data?.data || [],
    columns,
    pageCount: activityLogsResponse.data?.pagination?.total_pages || -1,
    state: {
      pagination,
    },
    manualPagination: true,
    getRowId: (row) => row?.id?.toString(),
    enableRowSelection: true,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return {
    table,
    activityLogsResponse,
  };
};

export default useListViewModel;
