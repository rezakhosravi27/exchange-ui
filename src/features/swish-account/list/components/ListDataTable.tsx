import listViewModel from '../view-models/listViewModel';

import type { SwishItemSchema } from '../schemas/swishItem.schema';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { SwishItemType } from '../types/swishItem.type';

import { DataTable } from '@/components/composite';

type ListDataTableProps = {
  setDeleteConfirmDialogOpen: (open: boolean) => void;
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (item: SwishItemType) => void;
  filters: FiltersFormType;
};

const ListDataTable = ({
  handleSelectedItem,
  setDeleteConfirmDialogOpen,
  setDetailsSheetOpen,
  setEditDialogOpen,
  filters,
}: ListDataTableProps) => {
  const { table, swishResponse } = listViewModel({
    handleSelectedItem,
    setDeleteConfirmDialogOpen,
    setDetailsSheetOpen,
    setEditDialogOpen,
    filters,
  });

  return (
    <DataTable<SwishItemSchema> table={table} loading={swishResponse.isLoading} />
  );
};

export default ListDataTable;
