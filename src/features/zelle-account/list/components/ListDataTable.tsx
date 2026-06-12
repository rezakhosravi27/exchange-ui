import listViewModel from '../view-models/listViewModel';

import type { ZelleItemSchema } from '../schemas/zelleItem.schema';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { ZelleItemType } from '../types/zelleItem.type';

import { DataTable } from '@/components/composite';

type ListDataTableProps = {
  setDeleteConfirmDialogOpen: (open: boolean) => void;
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (user: ZelleItemType) => void;
  filters: FiltersFormType;
};

const ListDataTable = ({
  handleSelectedItem,
  setDeleteConfirmDialogOpen,
  setDetailsSheetOpen,
  setEditDialogOpen,
  filters,
}: ListDataTableProps) => {
  const { table, zelleResponse } = listViewModel({
    handleSelectedItem,
    setDeleteConfirmDialogOpen,
    setDetailsSheetOpen,
    setEditDialogOpen,
    filters,
  });

  return (
    <DataTable<ZelleItemSchema> table={table} loading={zelleResponse.isLoading} />
  );
};

export default ListDataTable;
