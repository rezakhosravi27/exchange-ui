import { Ellipsis } from 'lucide-react';
import type { z } from 'zod';
import type { ColumnDef } from '@tanstack/react-table';
import type { CurrencyPriceType } from '../types/currencyPrice.type';
import type { currencyPriceItemSchema } from '../schemas/currencyPriceItem.schema';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type UseListTableColumnsProps = {
  onSelectEditOption?: (row: CurrencyPriceType) => void;
  onSelectDetailsOption?: (row: CurrencyPriceType) => void;
};

const useListTableColumns = ({
  onSelectEditOption,
}: UseListTableColumnsProps) => {
  const columns: Array<ColumnDef<z.infer<typeof currencyPriceItemSchema>>> = [
    {
      accessorKey: 'currency_id',
      header: 'ID',
      cell: ({ row }) => (
        <div className="text-sm font-medium text-foreground">
          {row.original?.currency_id ?? '-'}
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: 'currency',
      header: 'Currency',
      cell: ({ row }) => (
        <div className="text-sm text-muted-foreground">
          {row.original?.currency ?? '-'}
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: 'currency_name',
      header: 'Currency Name',
      cell: ({ row }) => (
        <div className="text-sm text-muted-foreground">
          {row.original?.currency_name ?? '-'}
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: 'buy_price',
      header: 'Buy Price',
      cell: ({ row }) => (
        <div className="text-sm font-medium text-green-600">
          {row.original?.buy_price != null
            ? Number(row.original.buy_price).toLocaleString()
            : '-'}
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: 'sell_price',
      header: 'Sell Price',
      cell: ({ row }) => (
        <div className="text-sm font-medium text-red-600">
          {row.original?.sell_price != null
            ? Number(row.original.sell_price).toLocaleString()
            : '-'}
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: 'actions',
      header: '',
      enableGlobalFilter: true,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Ellipsis className="w-5 h-5 text-muted-foreground cursor-pointer" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-32" align="start">
            <DropdownMenuGroup>
              <DropdownMenuItem
                onSelect={() => onSelectEditOption?.(row.original)}
              >
                Edit
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return { columns };
};

export default useListTableColumns;
