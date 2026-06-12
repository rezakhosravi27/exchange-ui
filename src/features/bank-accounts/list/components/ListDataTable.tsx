import type { DataTableProps } from '@/components/composite/data-table/data-table.types';
import type { AnyZodObject } from 'zod';
import { DataTable } from '@/components/composite';

const ListDataTable = <T extends AnyZodObject>(props: DataTableProps<T>) => {
  return <DataTable<T> {...props} />;
};

export default ListDataTable;

