import { useEffect, useState } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { parse } from 'date-fns';
import useListTableColumns from '../hooks/useListTableColumns';
import { COSTUMERS_KEY, useGetCostumers } from '../services/getCostumers';
import { useCreateCostumer } from '../services/createCostumer';
import { costumerAddSchema } from '../schemas/costumerAdd.schema';
import { useDeleteCostumer } from '../services/deleteCostumer';
import { costumerEditSchema } from '../schemas/costumerEdit.schema';
import { useEditCostumer } from '../services/editCostumer';
import type { PaginationState } from '@tanstack/react-table';
import type z from 'zod';
import type { CostumerType } from '../types/costumer.type';
import type { CustomersFilters } from '../types/customersFilters.type';

const useListViewModel = () => {
  const queryClient = useQueryClient();

  // #region States
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [isCostumerAddDialogOpen, setIsCostumerAddDialogOpen] =
    useState<boolean>(false);
  const [isCostumerEditDialogOpen, setIsCostumerEditDialogOpen] =
    useState<boolean>(false);
  const [deleteConfirmDialogOpen, setDeleteConfirmDialogOpen] =
    useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<CostumerType>();
  // #endregion

  // #region Queries Hooks
  const [filters, setFilters] = useState<CustomersFilters>({});

  const costumersResponse = useGetCostumers({
    pagination,
    filters,
  });
  // #endregion

  // #region Mutations Hooks
  const costumerMutate = useCreateCostumer({
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: [COSTUMERS_KEY] });
      setIsCostumerAddDialogOpen(false);
      addCostumerForm.reset();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const costumerEditMutate = useEditCostumer({
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: [COSTUMERS_KEY] });
      setIsCostumerEditDialogOpen(false);
      editCostumerForm.reset();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const costumerDeleteMutate = useDeleteCostumer({
    onSuccess: () => {
      toast.success('Customer is deleted');
      queryClient.invalidateQueries({ queryKey: [COSTUMERS_KEY] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  // #endregion

  useEffect(() => {
    if (costumersResponse.data?.pagination) {
      setPagination({
        pageIndex: costumersResponse.data.pagination.current_page - 1,
        pageSize: costumersResponse.data.pagination.per_page,
      });
    }
  }, [costumersResponse.data?.pagination]);

  useEffect(() => {
    editCostumerForm.reset({
      first_name: selectedItem?.first_name,
      last_name: selectedItem?.last_name,
      email: selectedItem?.email,
      birth_date: selectedItem?.birth_date
        ? parse(selectedItem.birth_date, 'yyyy-MM-dd', new Date()) // local date, no shift
        : undefined,
      mobile_number: selectedItem?.mobile_number,
      national_code: selectedItem?.id_number,
    });
  }, [selectedItem]);

  // #region Forms
  const addCostumerForm = useForm<z.infer<typeof costumerAddSchema>>({
    resolver: zodResolver(costumerAddSchema),
  });
  const editCostumerForm = useForm<z.infer<typeof costumerEditSchema>>({
    resolver: zodResolver(costumerEditSchema),
  });
  // #endregion

  // #region Handlers
  const onCostumerAddSubmit = (values: z.infer<typeof costumerAddSchema>) => {
    costumerMutate.mutate(values);
  };
  const onCostumerEditSubmit = (values: z.infer<typeof costumerEditSchema>) => {
    if (!selectedItem || !selectedItem.id) {
      toast.error('Selected customer not found');
      return;
    }
    const sendValues = {
      ...values,
      id: selectedItem.id,
    };
    costumerEditMutate.mutate(sendValues);
  };

  const handleSelectedItems = (row: CostumerType) => setSelectedItem(row);
  const onSelectDeleteOption = (row: CostumerType) => {
    handleDeleteConfirmDialogOpen(true);
    handleSelectedItems(row);
  };
  const onSelectEditOption = (row: CostumerType) => {
    handleEditCostumerDialogOpen(true);
    handleSelectedItems(row);
  };
  const handleAddCostumerDialogOpen = (open: boolean) =>
    setIsCostumerAddDialogOpen(open);
  const handleEditCostumerDialogOpen = (open: boolean) =>
    setIsCostumerEditDialogOpen(open);
  const handleDeleteConfirmDialogOpen = (open: boolean) =>
    setDeleteConfirmDialogOpen(open);
  const onDelete = () => {
    if (!selectedItem || !selectedItem.id) {
      toast.error('Selected customer not found');
      return;
    }

    costumerDeleteMutate.mutate(selectedItem?.id);
  };

  // #endregion

  // #region Table
  const { columns } = useListTableColumns({
    onSelectDeleteOption,
    onSelectEditOption,
  });
  const table = useReactTable({
    data: costumersResponse.data?.data || [],
    columns,
    pageCount: costumersResponse.data?.pagination?.total_pages || -1,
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
  // #endregion

  const applyFilters = (nextFilters: CustomersFilters) => {
    setFilters(nextFilters);
    setPagination((prev) => ({
      ...prev,
      pageIndex: 0,
    }));
  };

  return {
    table,
    selectedItem,
    costumersResponse,
    addCostumerForm,
    isCostumerAddDialogOpen,
    isCostumerEditDialogOpen,
    costumerMutate,
    deleteConfirmDialogOpen,
    costumerDeleteMutate,
    editCostumerForm,
    costumerEditMutate,
    handleAddCostumerDialogOpen,
    handleDeleteConfirmDialogOpen,
    handleEditCostumerDialogOpen,
    onCostumerAddSubmit,
    onCostumerEditSubmit,
    onDelete,
    filters: {
      filterValues: filters,
      applyFilters,
    },
    paginationState: {
      pagination,
      setPagination,
    },
  };
};

export default useListViewModel;
