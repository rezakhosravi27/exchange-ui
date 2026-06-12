import { BadgeCheckIcon, Ellipsis } from 'lucide-react';
import type { z } from 'zod';
import type { ColumnDef } from '@tanstack/react-table';
import type { PaypalType } from '../types/paypal.type';
import type { paypalItemSchema } from '../schemas/paypalItem.schema';
import { TypographyP } from '@/components/ui/typography';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

type UseListTableColumnsProps = {
  onSelectDeleteOption?: (row: PaypalType) => void;
  onSelectEditOption?: (row: PaypalType) => void;
  onSelectDetailsOption?: (row: PaypalType) => void;
};

const useListTableColumns = ({
  onSelectDeleteOption,
  onSelectEditOption,
}: UseListTableColumnsProps) => {
  const columns: Array<ColumnDef<z.infer<typeof paypalItemSchema>>> = [
    {
      accessorKey: 'account_holder',
      header: 'Account Holder',
      cell: ({ row }) => {
        return <TypographyP>{row.original?.account_holder}</TypographyP>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'customer_name',
      header: 'Customer',
      cell: ({ row }) => {
        return <TypographyP>{row.original?.customer_name}</TypographyP>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => {
        return <TypographyP>{row?.original?.email}</TypographyP>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'is_active',
      header: 'Active',
      cell: ({ row }) => (
        <>
          {row.original?.is_active ? (
            <Badge
              variant="secondary"
              className="bg-blue-500 text-white dark:bg-blue-600"
            >
              <BadgeCheckIcon />
              Active
            </Badge>
          ) : (
            <Badge variant="destructive">Not Active</Badge>
          )}
        </>
      ),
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
            <DropdownMenuGroup>
              <DropdownMenuItem
                onSelect={() => onSelectEditOption?.(row.original)}
              >
                Edit
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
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
