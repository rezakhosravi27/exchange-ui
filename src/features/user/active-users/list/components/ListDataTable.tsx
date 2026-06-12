import listViewModel from '../view-models/listViewModel';
import type { userSchema } from '../../../shared/schemas/user.schema';
import type { UserType } from '../../../shared/types/user.type';
import { DataTable } from '@/components/composite';

type ListDataTableProps = {
  setDeleteConfirmDialogOpen: (open: boolean) => void;
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (user: UserType) => void;
};

const ListDataTable = ({
  handleSelectedItem,
  setDeleteConfirmDialogOpen,
  setDetailsSheetOpen,
  setEditDialogOpen,
}: ListDataTableProps) => {
  const { table, usersResponse } = listViewModel({
    handleSelectedItem,
    setDeleteConfirmDialogOpen,
    setDetailsSheetOpen,
    setEditDialogOpen,
  });
  return (
    <DataTable<typeof userSchema>
      table={table}
      loading={usersResponse.isLoading}
    />
  );
};

export default ListDataTable;
