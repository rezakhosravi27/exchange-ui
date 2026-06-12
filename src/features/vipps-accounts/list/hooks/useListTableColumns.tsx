import { Ellipsis } from 'lucide-react';
import type { z } from 'zod';
import type { ColumnDef } from '@tanstack/react-table';
import type { vippsAccountSchema } from '../schema/vippsAccount.schema';
import type { VippsAccountType } from '../types/vippsAccount.type';
import { TypographyP } from '@/components/ui/typography';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type UseListTableColumnsProps = {
  onSelectDeleteOption?: (row: VippsAccountType) => void;
  onSelectEditOption?: (row: VippsAccountType) => void;
};

const useListTableColumns = ({
  onSelectDeleteOption,
  onSelectEditOption,
}: UseListTableColumnsProps = {}) => {
  const columns: Array<ColumnDef<z.infer<typeof vippsAccountSchema>>> = [
    {
      accessorKey: 'account_holder',
      header: 'Account Holder',
      cell: ({ row }) => <TypographyP>{row.original.account_holder}</TypographyP>,
    },
    {
      accessorKey: 'phone_number',
      header: 'Phone Number',
      cell: ({ row }) => <TypographyP>{row.original.phone_number}</TypographyP>,
    },
    {
      accessorKey: 'customer_name',
      header: 'Customer',
      cell: ({ row }) => <TypographyP>{row.original.customer_name}</TypographyP>,
    },
    {
      accessorKey: 'country_name',
      header: 'Country',
      cell: ({ row }) => <TypographyP>{row.original.country_name}</TypographyP>,
    },
    {
      accessorKey: 'is_active',
      header: 'Status',
      cell: ({ row }) => (
        <Badge variant={row.original.is_active ? 'secondary' : 'destructive'}>
          {row.original.is_active ? 'Active' : 'Inactive'}
        </Badge>
      ),
    },
    {
      accessorKey: 'created_at',
      header: 'Created At',
      cell: ({ row }) => <TypographyP>{row.original.created_at}</TypographyP>,
    },
    {
      accessorKey: 'actions',
      header: '',
      enableGlobalFilter: true,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Ellipsis className="size-4 cursor-pointer" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-24" align="start">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem
                onSelect={() => onSelectEditOption?.(row.original)}
              >
                Edit
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="group flex items-center gap-2 focus:bg-destructive text-destructive focus:font-normal font-semibold"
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
