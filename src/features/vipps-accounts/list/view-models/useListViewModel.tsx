import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import useListTableColumns from '../hooks/useListTableColumns';
import {
  VIPPS_ACCOUNTS_KEY,
  useGetVippsAccounts,
} from '../services/getVippsAccounts';
import { useDeleteVippsAccount } from '../services/deleteVippsAccount';
import { useEditVippsAccount } from '../services/editVippsAccount';
import type { VippsAccountsFilters } from '../services/getVippsAccounts';
import type { z } from 'zod';
import type { UIEventHandler } from 'react';
import type { PaginationState } from '@tanstack/react-table';
import type { CostumerType } from '@/features/costumers/list/types/costumer.type';
import type { VippsAccountType } from '../types/vippsAccount.type';
import type { FiltersFormType } from '../types/filtersForm.type';
import { useCreateVippsAccount } from '@/features/vipps-accounts/create/services/createVippsAccount';
import { createVippsAccountSchema } from '@/features/vipps-accounts/create/schemas/createVippsAccount.schema';
import { useInfiniteCustomers } from '@/features/costumers/list/services/getCostumers';

const useListViewModel = () => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [filters, setFilters] = useState<VippsAccountsFilters>({});
  const [isAddDialogOpen, setIsAddDialogOpen] = useState<boolean>(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState<boolean>(false);
  const [deleteConfirmDialogOpen, setDeleteConfirmDialogOpen] =
    useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<VippsAccountType>();

  const vippsAccountsResponse = useGetVippsAccounts(pagination, filters);

  const infiniteCostumers = useInfiniteCustomers();
  const customers: Array<CostumerType> =
    infiniteCostumers.data?.pages.flatMap((page) => page.data) ?? [];

  const onScrollEndCapture: UIEventHandler<HTMLDivElement> = () => {
    if (
      infiniteCostumers.hasNextPage &&
      !infiniteCostumers.isFetchingNextPage
    ) {
      infiniteCostumers.fetchNextPage();
    }
  };

  useEffect(() => {
    if (vippsAccountsResponse.data?.pagination) {
      setPagination({
        pageIndex: vippsAccountsResponse.data.pagination.current_page - 1,
        pageSize: vippsAccountsResponse.data.pagination.per_page,
      });
    }
  }, [vippsAccountsResponse.data?.pagination]);

  const { columns } = useListTableColumns({
    onSelectDeleteOption: (row) => {
      setSelectedItem(row);
      setDeleteConfirmDialogOpen(true);
    },
    onSelectEditOption: (row) => {
      setSelectedItem(row);
      editForm.reset({
        account_holder: row.account_holder,
        phone_number: row.phone_number,
        customer_id: row.customer_id,
        country_name: row.country_name,
        is_active: row.is_active,
      });
      setIsEditDialogOpen(true);
    },
  });

  const table = useReactTable({
    data: vippsAccountsResponse.data?.data || [],
    columns,
    pageCount: vippsAccountsResponse.data?.pagination?.total_pages || -1,
    state: {
      pagination,
    },
    manualPagination: true,
    getRowId: (row) => row?.id?.toString(),
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const applyFilters = (values: FiltersFormType) => {
    const normalizedFilters: VippsAccountsFilters = {
      mobile_number: values.mobile_number?.trim() || undefined,
      email: values.email?.trim() || undefined,
      id_number: values.id_number?.trim() || undefined,
    };
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.log('[Vipps Filters Submit]', { values, normalizedFilters });
    }
    setFilters(normalizedFilters);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };

  const createForm = useForm<z.infer<typeof createVippsAccountSchema>>({
    resolver: zodResolver(createVippsAccountSchema),
    defaultValues: {
      is_active: true,
    },
  });

  const editForm = useForm<z.infer<typeof createVippsAccountSchema>>({
    resolver: zodResolver(createVippsAccountSchema),
  });

  const queryClient = useQueryClient();

  const createMutation = useCreateVippsAccount({
    onSuccess: () => {
      setIsAddDialogOpen(false);
      createForm.reset({ is_active: true });
      queryClient.invalidateQueries({ queryKey: [VIPPS_ACCOUNTS_KEY] });
    },
  });

  const onCreateSubmit = (values: z.infer<typeof createVippsAccountSchema>) => {
    createMutation.mutate(values);
  };

  const onCreateCancel = () => {
    setIsAddDialogOpen(false);
    createForm.reset({ is_active: true });
  };

  const editMutation = useEditVippsAccount({
    onSuccess: () => {
      toast.success('Vipps account updated');
      setIsEditDialogOpen(false);
      queryClient.invalidateQueries({ queryKey: [VIPPS_ACCOUNTS_KEY] });
    },
    onError: (error) => toast.error(error.message),
  });

  const deleteMutation = useDeleteVippsAccount({
    onSuccess: () => {
      toast.success('Vipps account deleted');
      setDeleteConfirmDialogOpen(false);
      queryClient.invalidateQueries({ queryKey: [VIPPS_ACCOUNTS_KEY] });
    },
    onError: (error) => toast.error(error.message),
  });

  const onEditSubmit = (values: z.infer<typeof createVippsAccountSchema>) => {
    if (!selectedItem?.id) {
      toast.error('Selected Vipps account not found');
      return;
    }
    editMutation.mutate({ id: selectedItem.id, body: values });
  };

  const onDelete = () => {
    if (!selectedItem?.id) {
      toast.error('Selected Vipps account not found');
      return;
    }
    deleteMutation.mutate(selectedItem.id);
  };

  return {
    table,
    vippsAccountsResponse,
    applyFilters,
    isAddDialogOpen,
    handleAddDialogOpen: setIsAddDialogOpen,
    createForm,
    onCreateSubmit,
    onCreateCancel,
    createMutation,
    customerOptions: customers,
    isEditDialogOpen,
    handleEditDialogOpen: setIsEditDialogOpen,
    deleteConfirmDialogOpen,
    handleDeleteConfirmDialogOpen: setDeleteConfirmDialogOpen,
    editForm,
    onEditSubmit,
    onDelete,
    deleteMutation,
    editMutation,
    onScrollEndCapture,
  };
};

export default useListViewModel;
