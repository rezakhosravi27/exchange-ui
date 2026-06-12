import { Ellipsis } from 'lucide-react';

import type { ColumnDef } from '@tanstack/react-table';
import type { ZelleItemType } from '../types/zelleItem.type';

import { Badge } from '@/components/ui/badge';
import { TypographyP } from '@/components/ui/typography';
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
  onSelectDeleteOption?: (row: ZelleItemType) => void;
  onSelectEditOption?: (row: ZelleItemType) => void;
  onSelectDetailsOption?: (row: ZelleItemType) => void;
};

const useListTableColumns = ({
  onSelectDeleteOption,
  onSelectEditOption,
  onSelectDetailsOption,
}: UseListTableColumnsProps = {}) => {
  const columns: Array<ColumnDef<ZelleItemType>> = [
    {
      accessorKey: 'account_holder',
      header: 'Account Holder',
      cell: ({ row }) => <TypographyP>{row.original.account_holder}</TypographyP>,
    },
    {
      accessorKey: 'zelle_alis',
      header: 'Alias',
      cell: ({ row }) => <TypographyP>{row.original.zelle_alis}</TypographyP>,
    },
    {
      accessorKey: 'alias_type',
      header: 'Alias Type',
      cell: ({ row }) => <TypographyP>{row.original.alias_type}</TypographyP>,
    },
    {
      accessorKey: 'customer_name',
      header: 'Customer',
      cell: ({ row }) => <TypographyP>{row.original.customer_name}</TypographyP>,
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
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Ellipsis className="size-4 cursor-pointer" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-32" align="start">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem
                onSelect={() => onSelectDetailsOption?.(row.original)}
              >
                View details
              </DropdownMenuItem>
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
