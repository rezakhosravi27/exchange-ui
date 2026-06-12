import listViewModel from '../view-models/listViewModel';
import type { userSchema } from '../../../shared/schemas/user.schema';
import type { UserType } from '../../../shared/types/user.type';
import { DataTable } from '@/components/composite';

type ListDataTableProps = {
  setRestoreConfirmDialogOpen: (open: boolean) => void;
  handleSelectedItem: (user: UserType) => void;
};

const ListDataTable = ({
  handleSelectedItem,
  setRestoreConfirmDialogOpen,
}: ListDataTableProps) => {
  const { table, deletedUsersResponse } = listViewModel({
    handleSelectedItem,
    setRestoreConfirmDialogOpen,
  });
  return (
    <DataTable<typeof userSchema>
      table={table}
      loading={deletedUsersResponse.isLoading}
    />
  );
};

export default ListDataTable;
