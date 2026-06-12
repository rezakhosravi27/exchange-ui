import { Ellipsis } from 'lucide-react';

import type { ColumnDef } from '@tanstack/react-table';
import type { SwishItemType } from '../types/swishItem.type';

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
  onSelectDeleteOption?: (row: SwishItemType) => void;
  onSelectEditOption?: (row: SwishItemType) => void;
  onSelectDetailsOption?: (row: SwishItemType) => void;
};

const useListTableColumns = ({
  onSelectDeleteOption,
  onSelectEditOption,
  onSelectDetailsOption,
}: UseListTableColumnsProps = {}) => {
  const columns: Array<ColumnDef<SwishItemType>> = [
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
      accessorKey: 'mobile_number',
      header: 'Mobile Number',
      cell: ({ row }) => (
        <TypographyP>{row.original.mobile_number ?? '-'}</TypographyP>
      ),
    },
    {
      accessorKey: 'id_number',
      header: 'ID Number',
      cell: ({ row }) => <TypographyP>{row.original.id_number ?? '-'}</TypographyP>,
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
