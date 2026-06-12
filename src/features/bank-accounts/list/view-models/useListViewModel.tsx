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
  BANK_ACCOUNTS_KEY,
  useGetBankAccounts,
} from '../services/getBankAccounts';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { z } from 'zod';
import type { UIEventHandler } from 'react';
import type { BankAccountType } from '../types/bankAccount.type';
import type { PaginationState } from '@tanstack/react-table';
import { useCreateBankAccount } from '@/features/bank-accounts/create/services/createBankAccount';
import { createBankAccountSchema } from '@/features/bank-accounts/create/schemas/createBankAccount.schema';
import { useInfiniteCustomers } from '@/features/costumers/list/services/getCostumers';

const useListViewModel = () => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [isAddDialogOpen, setIsAddDialogOpen] = useState<boolean>(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState<boolean>(false);
  const [isDeleteConfirmDialogOpen, setIsDeleteConfirmDialogOpen] =
    useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<BankAccountType | null>(
    null,
  );
  const [filterValues, setFilterValues] = useState<FiltersFormType>({});

  const bankAccountsResponse = useGetBankAccounts(pagination, filterValues);

  const setEditDialogOpen = (open: boolean) => setIsEditDialogOpen(open);
  const setDeleteConfirmDialogOpen = (open: boolean) =>
    setIsDeleteConfirmDialogOpen(open);
  const handleSelectedItem = (paypal: BankAccountType) =>
    setSelectedItem(paypal);
  const onSelectDeleteOption = (row: BankAccountType) => {
    setDeleteConfirmDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectEditOption = (row: BankAccountType) => {
    setEditDialogOpen(true);
    handleSelectedItem(row);
  };
  const applyFilters = (filters: FiltersFormType) => setFilterValues(filters);

  useEffect(() => {
    if (bankAccountsResponse.data?.pagination) {
      setPagination({
        pageIndex: bankAccountsResponse.data.pagination.current_page - 1,
        pageSize: bankAccountsResponse.data.pagination.per_page,
      });
    }
  }, [bankAccountsResponse.data?.pagination]);

  const { columns } = useListTableColumns({
    onSelectDeleteOption,
    onSelectEditOption,
  });

  const table = useReactTable({
    data: bankAccountsResponse.data?.data || [],
    columns,
    pageCount: bankAccountsResponse.data?.pagination?.total_pages || -1,
    state: {
      pagination,
    },
    manualPagination: true,
    getRowId: (row: any) => row?.id?.toString(),
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const queryClient = useQueryClient();

  const createForm = useForm<z.infer<typeof createBankAccountSchema>>({
    resolver: zodResolver(createBankAccountSchema),
  });

  const createMutation = useCreateBankAccount({
    onSuccess: () => {
      toast.success('Bank account created');
      setIsAddDialogOpen(false);
      createForm.reset();
      queryClient.refetchQueries({ queryKey: [BANK_ACCOUNTS_KEY] });
    },
    onError: (error) => toast.error(error.message),
  });

  const onCreateSubmit = (values: z.infer<typeof createBankAccountSchema>) => {
    createMutation.mutate(values);
  };

  const onCreateCancel = () => {
    setIsAddDialogOpen(false);
    createForm.reset();
  };

  const infiniteCostumers = useInfiniteCustomers();
  const costumers =
    infiniteCostumers.data?.pages.flatMap((page) => page.data) ?? [];

  const onScrollEndCapture: UIEventHandler<HTMLDivElement> = () => {
    if (
      infiniteCostumers.hasNextPage &&
      !infiniteCostumers.isFetchingNextPage
    ) {
      infiniteCostumers.fetchNextPage();
    }
  };

  return {
    table,
    bankAccountsResponse,
    applyFilters,
    isAddDialogOpen,
    handleAddDialogOpen: setIsAddDialogOpen,
    createForm,
    onCreateSubmit,
    onCreateCancel,
    createMutation,
    customerOptions: costumers,
    onScrollEndCapture,
    selectedItem,
    dialogs: {
      isEditDialogOpen,
      setEditDialogOpen,
      isDeleteConfirmDialogOpen,
      setDeleteConfirmDialogOpen,
    },
    onSelectDeleteOption,
    onSelectEditOption,
    filterValues,
    pagination,
  };
};

export default useListViewModel;
