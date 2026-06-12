import { Ellipsis } from 'lucide-react';
import type { bankAccountSchema } from '../schema/bankAccount.schema';
import type { z } from 'zod';
import type { BankAccountType } from '../types/bankAccount.type';
import type { ColumnDef } from '@tanstack/react-table';
import { formatToLocalDate } from '@/shared/utils/date-format';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/shared/utils/classnames';

type UseListTableColumns = {
  onSelectDeleteOption?: (row: BankAccountType) => void;
  onSelectEditOption?: (row: BankAccountType) => void;
};

const CellText = ({
  value,
  mono,
}: {
  value?: string | number | null;
  mono?: boolean;
}) => (
  <span className={cn('text-sm truncate', mono && 'font-mono tracking-tight')}>
    {value ?? '-'}
  </span>
);

const useListTableColumns = ({
  onSelectDeleteOption,
  onSelectEditOption,
}: UseListTableColumns) => {
  const columns: Array<ColumnDef<z.infer<typeof bankAccountSchema>>> = [
    {
      accessorKey: 'customer_name',
      header: 'Customer',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <span className="font-medium">
            {row.original.customer_name ?? '-'}
          </span>
        </div>
      ),
    },
    {
      accessorKey: 'account_holder',
      header: 'Holder',
      cell: ({ row }) => (
        <Badge variant="secondary">{row.original.account_holder ?? '-'}</Badge>
      ),
    },
    {
      accessorKey: 'bank_name',
      header: 'Bank',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <CellText value={row.original.bank_name} />
        </div>
      ),
    },
    {
      accessorKey: 'country_name',
      header: 'Country',
      cell: ({ row }) => <CellText value={row.original.country_name} />,
    },
    {
      accessorKey: 'country_code',
      header: 'Code',
      cell: ({ row }) => (
        <Badge variant="outline">{row.original.country_code ?? '-'}</Badge>
      ),
    },
    {
      accessorKey: 'iban',
      header: 'IBAN',
      cell: ({ row }) => <CellText value={row.original.iban} mono />,
    },
    {
      accessorKey: 'transit_number',
      header: 'Transit #',
      cell: ({ row }) => <CellText value={row.original.transit_number} mono />,
    },
    {
      accessorKey: 'institution_number',
      header: 'Institution #',
      cell: ({ row }) => (
        <CellText value={row.original.institution_number} mono />
      ),
    },
    {
      accessorKey: 'account_number',
      header: 'Account #',
      cell: ({ row }) => <CellText value={row.original.account_number} mono />,
    },
    {
      accessorKey: 'account_type',
      header: 'Type',
      cell: ({ row }) => (
        <Badge variant="outline">{row.original.account_type ?? '-'}</Badge>
      ),
    },
    {
      accessorKey: 'bank_identifier_code',
      header: 'Bank Identifier Code',
      cell: ({ row }) => (
        <CellText value={row.original.bank_identifier_code} mono />
      ),
    },
    {
      accessorKey: 'aba_number',
      header: 'ABA',
      cell: ({ row }) => <CellText value={row.original.aba_number} mono />,
    },
    {
      accessorKey: 'cc_code_usd',
      header: 'CC Code USD',
      cell: ({ row }) => <CellText value={row.original.cc_code_usd} mono />,
    },
    {
      accessorKey: 'card_number',
      header: 'Card',
      cell: ({ row }) => <CellText value={row.original.card_number} mono />,
    },
    {
      accessorKey: 'created_at',
      header: 'Created',
      cell: ({ row }) => (
        <span className="text-xs text-muted-foreground">
          {formatToLocalDate(row.original.created_at) ?? '-'}
        </span>
      ),
    },
    {
      accessorKey: 'actions',
      header: '',
      enableGlobalFilter: false,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-1 hover:bg-muted rounded">
              <Ellipsis className="size-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-32" align="end">
            <DropdownMenuGroup>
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
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return { columns };
};

export default useListTableColumns;
