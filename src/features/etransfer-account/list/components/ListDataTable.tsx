import listViewModel from '../view-models/listViewModel';

import type { EtransferItemSchema } from '../schemas/etransferItem.schema';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { EtransferItemType } from '../types/etransferItem.type';

import { DataTable } from '@/components/composite';

type ListDataTableProps = {
  setDeleteConfirmDialogOpen: (open: boolean) => void;
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (item: EtransferItemType) => void;
  filters: FiltersFormType;
};

const ListDataTable = ({
  handleSelectedItem,
  setDeleteConfirmDialogOpen,
  setDetailsSheetOpen,
  setEditDialogOpen,
  filters,
}: ListDataTableProps) => {
  const { table, etransferResponse } = listViewModel({
    handleSelectedItem,
    setDeleteConfirmDialogOpen,
    setDetailsSheetOpen,
    setEditDialogOpen,
    filters,
  });

  return (
    <DataTable<EtransferItemSchema>
      table={table}
      loading={etransferResponse.isLoading}
    />
  );
};

export default ListDataTable;
