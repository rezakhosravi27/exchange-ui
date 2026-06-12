import { Ellipsis } from 'lucide-react';
import { formatToLocalDate } from '@/shared/utils/date-format';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { ColumnDef } from '@tanstack/react-table';
import type { z } from 'zod';
import type { tradeAllocationItemSchema } from '../schema/tradeAllocationItem.schema';
import { getAccountDetails } from '../utils/accountDetails';

type AllocationItem = z.infer<typeof tradeAllocationItemSchema>;

type UseListTableColumnsProps = {
  onSelectDetailsOption?: (
    row: z.infer<typeof tradeAllocationItemSchema>,
  ) => void;
};

const useListTableColumns = ({
  onSelectDetailsOption,
}: UseListTableColumnsProps) => {
  const columns: Array<ColumnDef<AllocationItem>> = [
    {
      accessorKey: 'id',
      header: 'ID',
      cell: ({ row }) => (
        <div className="text-sm font-medium text-foreground">
          {row.original?.id ?? '-'}
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: 'from_accountable',
      header: 'From Accountable',
      cell: ({ row }) => {
        const account = getAccountDetails(row.original?.from_accountable);
        const holder =
          typeof account?.account_holder === 'string'
            ? account.account_holder
            : '-';

        return <div className="text-sm text-muted-foreground">{holder}</div>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'to_accountable',
      header: 'To Accountable',
      cell: ({ row }) => {
        const account = getAccountDetails(row.original?.to_accountable);
        const holder =
          typeof account?.account_holder === 'string'
            ? account.account_holder
            : '-';

        return <div className="text-sm text-muted-foreground">{holder}</div>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'buy_amount_fx',
      header: 'Buy Amount FX',
      cell: ({ row }) => (
        <div className="text-sm font-medium text-foreground">
          {row.original?.buy_amount_fx ?? '-'}
        </div>
      ),
    },
    {
      accessorKey: 'buy_amount_irt',
      header: 'Buy Amount IRT',
      cell: ({ row }) => (
        <div className="text-sm font-medium text-foreground">
          {row.original?.buy_amount_irt ?? '-'}
        </div>
      ),
    },
    {
      accessorKey: 'sell_amount_fx',
      header: 'Sell Amount FX',
      cell: ({ row }) => (
        <div className="text-sm font-medium text-foreground">
          {row.original?.sell_amount_fx ?? '-'}
        </div>
      ),
    },
    {
      accessorKey: 'sell_amount_irt',
      header: 'Sell Amount IRT',
      cell: ({ row }) => (
        <div className="text-sm font-medium text-foreground">
          {row.original?.sell_amount_irt ?? '-'}
        </div>
      ),
    },
    {
      accessorKey: 'sell_transaction_id',
      header: 'Sell Transaction ID',
      cell: ({ row }) => (
        <div className="text-sm text-muted-foreground">
          {row.original?.sell_transaction_id ?? '-'}
        </div>
      ),
    },
    {
      accessorKey: 'buy_transaction_id',
      header: 'Buy Transaction ID',
      cell: ({ row }) => (
        <div className="text-sm text-muted-foreground">
          {row.original?.buy_transaction_id ?? '-'}
        </div>
      ),
    },
    {
      accessorKey: 'clearing_date',
      header: 'Clearing Date',
      cell: ({ row }) => (
        <div className="text-sm text-muted-foreground">
          {row.original?.clearing_date ?? '-'}
        </div>
      ),
    },
    {
      accessorKey: 'profit_irt',
      header: 'Profit IRT',
      cell: ({ row }) => (
        <div
          className={`text-sm font-medium ${
            Number(row.original?.profit_irt) >= 0
              ? 'text-green-600'
              : 'text-red-600'
          }`}
        >
          {row.original?.profit_irt ?? '-'}
        </div>
      ),
    },
    {
      accessorKey: 'created_at',
      header: 'Created At',
      cell: ({ row }) => (
        <div className="text-sm text-muted-foreground">
          {row.original?.created_at
            ? formatToLocalDate(row.original.created_at)
            : '-'}
        </div>
      ),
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
                onSelect={() => onSelectDetailsOption?.(row.original)}
              >
                View Details
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return { columns };
};

export default useListTableColumns;
