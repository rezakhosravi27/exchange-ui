import listViewModel from '../view-models/listViewModel';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { PaypalType } from '../types/paypal.type';
import type { paypalItemSchema } from '../schemas/paypalItem.schema';
import { DataTable } from '@/components/composite';

type ListDataTableProps = {
  setDeleteConfirmDialogOpen: (open: boolean) => void;
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (user: PaypalType) => void;
  filters: FiltersFormType;
};

const ListDataTable = ({
  handleSelectedItem,
  setDeleteConfirmDialogOpen,
  setDetailsSheetOpen,
  setEditDialogOpen,
  filters,
}: ListDataTableProps) => {
  const { table, paypalResponse } = listViewModel({
    handleSelectedItem,
    setDeleteConfirmDialogOpen,
    setDetailsSheetOpen,
    setEditDialogOpen,
    filters,
  });

  return (
    <DataTable<typeof paypalItemSchema>
      table={table}
      loading={paypalResponse.isLoading}
    />
  );
};

export default ListDataTable;
