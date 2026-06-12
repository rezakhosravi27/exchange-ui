import type { Table } from '@tanstack/react-table';
import type { AnyZodObject, TypeOf } from 'zod';

export interface DataTableProps<T extends AnyZodObject> {
  table: Table<TypeOf<T>>;
  loading?: boolean;
  showPagination?: boolean;
}
