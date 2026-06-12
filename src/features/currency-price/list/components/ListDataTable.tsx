import listViewModel from '../view-models/listViewModel';
import type { currencyPriceItemSchema } from '../schemas/currencyPriceItem.schema';
import type { CurrencyPriceType } from '../types/currencyPrice.type';
import { DataTable } from '@/components/composite';

type ListDataTableProps = {
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (user: CurrencyPriceType) => void;
};

const ListDataTable = ({
  handleSelectedItem,
  setDetailsSheetOpen,
  setEditDialogOpen,
}: ListDataTableProps) => {
  const { table, currencyPricesResponse } = listViewModel({
    handleSelectedItem,
    setDetailsSheetOpen,
    setEditDialogOpen,
  });

  if (currencyPricesResponse.isError)
    return <div>Error {currencyPricesResponse.error.message}</div>;

  return (
    <DataTable<typeof currencyPriceItemSchema>
      table={table}
      loading={currencyPricesResponse.isLoading}
    />
  );
};

export default ListDataTable;
