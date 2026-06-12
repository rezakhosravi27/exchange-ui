import {
  AlertTriangleIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  BadgeCheckIcon,
  Ellipsis,
  XCircleIcon,
} from 'lucide-react';
import type { ColumnDef } from '@tanstack/react-table';
import type { z } from 'zod';
import type { tradeTransactionItemSchema } from '../schema/tradeTransactionItem.schema';
import { TypographyP } from '@/components/ui/typography';
import { Badge } from '@/components/ui/badge';
import { formatToLocalDate } from '@/shared/utils/date-format';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type UseListTableColumnsProps = {
  onSelectEditOption?: (
    row: z.infer<typeof tradeTransactionItemSchema>,
  ) => void;
  onSelectDeleteOption?: (
    row: z.infer<typeof tradeTransactionItemSchema>,
  ) => void;
};

const useListTableColumns = ({
  onSelectEditOption,
  onSelectDeleteOption,
}: UseListTableColumnsProps = {}) => {
  const columns: Array<ColumnDef<z.infer<typeof tradeTransactionItemSchema>>> =
    [
      {
        accessorKey: 'display_number',
        header: 'Transaction #',
        cell: ({ row }) => (
          <TypographyP className="font-medium text-muted-foreground">
            {row.original?.display_number}
          </TypographyP>
        ),
      },
      {
        accessorKey: 'direction',
        header: 'Direction',
        cell: ({ row }) =>
          row.original?.direction === 1 ? (
            <Badge variant="destructive" className="flex items-center gap-1">
              <ArrowUpIcon className="size-4" />
              Buy from Customer
            </Badge>
          ) : (
            <Badge
              variant="default"
              className="flex items-center gap-1 bg-emerald-500"
            >
              <ArrowDownIcon className="size-4" />
              Sell to Customer
            </Badge>
          ),
      },
      {
        accessorKey: 'currency',
        header: 'Currency',
        cell: ({ row }) => (
          <Badge variant="outline" className="text-xs px-2 py-1">
            {row.original?.currency}
          </Badge>
        ),
      },
      {
        accessorKey: 'amount',
        header: 'Amount',
        cell: ({ row }) => (
          <TypographyP>
            {Number(row.original.amount).toLocaleString()}
          </TypographyP>
        ),
      },
      {
        accessorKey: 'rate_irt',
        header: 'Rate (IRT)',
        cell: ({ row }) => (
          <TypographyP>
            {Number(row.original.rate_irt).toLocaleString()}
          </TypographyP>
        ),
      },
      {
        accessorKey: 'amount_irt',
        header: 'Amount (IRT)',
        cell: ({ row }) => (
          <TypographyP>
            {Number(row.original.amount_irt).toLocaleString()}
          </TypographyP>
        ),
      },
      {
        accessorKey: 'remaining_irt',
        header: 'Remaining (IRT)',
        cell: ({ row }) => (
          <TypographyP className="text-right tabular-nums text-yellow-600">
            {Number(row.original.remaining_irt).toLocaleString()}
          </TypographyP>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) =>
          row.original?.status === 'active' ? (
            <Badge className="flex items-center gap-1 bg-emerald-500 text-white dark:bg-emerald-600">
              <BadgeCheckIcon className="size-4" />
              Active
            </Badge>
          ) : (
            <Badge className="flex items-center gap-1 bg-red-500 text-white">
              <XCircleIcon className="size-4" />
              Inactive
            </Badge>
          ),
      },
      {
        accessorKey: 'is_urgent',
        header: 'Urgency',
        cell: ({ row }) =>
          row.original?.is_urgent ? (
            <Badge variant="destructive" className="flex items-center gap-1">
              <AlertTriangleIcon className="size-4" />
              Urgent
            </Badge>
          ) : (
            <TypographyP>Normal</TypographyP>
          ),
      },
      {
        accessorKey: 'accountable_type',
        header: 'Account Type',
        cell: ({ row }) => (
          <TypographyP>{row.original.accountable_type}</TypographyP>
        ),
      },
      {
        accessorKey: 'happened_at',
        header: 'Date',
        cell: ({ row }) => (
          <TypographyP>
            {formatToLocalDate(row.original.happened_at)}
          </TypographyP>
        ),
      },
      {
        accessorKey: 'clearing_date',
        header: 'Clearing Date',
        cell: ({ row }) => (
          <TypographyP>
            {formatToLocalDate(row.original.clearing_date)}
          </TypographyP>
        ),
      },
      {
        id: 'actions',
        header: '',
        enableHiding: false,
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1 hover:bg-muted rounded" type="button">
                <Ellipsis className="size-4 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-28">
              <DropdownMenuItem
                onSelect={() => onSelectEditOption?.(row.original)}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onSelect={() => onSelectDeleteOption?.(row.original)}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ];

  return { columns };
};

export default useListTableColumns;
