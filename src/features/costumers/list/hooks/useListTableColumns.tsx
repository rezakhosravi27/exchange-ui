import { Ellipsis } from 'lucide-react';
import type { z } from 'zod';
import type { ColumnDef } from '@tanstack/react-table';
import type { costumerSchema } from '../schemas/costumer.schema';
import type { CostumerType } from '../types/costumer.type';
import { TypographyP } from '@/components/ui/typography';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { formatPhone } from '@/shared/utils/formatPhoneNumber';

type UseListTableColumnsProps = {
  onSelectDeleteOption?: (row: CostumerType) => void;
  onSelectEditOption?: (row: CostumerType) => void;
};

const useListTableColumns = ({
  onSelectDeleteOption,
  onSelectEditOption,
}: UseListTableColumnsProps) => {
  const columns: Array<ColumnDef<z.infer<typeof costumerSchema>>> = [
    {
      accessorKey: 'firstName',
      header: 'First Name',
      cell: ({ row }) => {
        return <TypographyP>{row.original.first_name}</TypographyP>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'lastName',
      header: 'Last Name',
      cell: ({ row }) => {
        return <TypographyP>{row.original.last_name}</TypographyP>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => <TypographyP>{row.original.email}</TypographyP>,
    },
    {
      accessorKey: 'mobileNumber',
      header: 'Mobile Number',
      cell: ({ row }) => (
        <TypographyP>{formatPhone(row.original.mobile_number)}</TypographyP>
      ),
    },
    {
      accessorKey: 'idType',
      header: 'Id Type',
      cell: ({ row }) => <TypographyP>{row.original.id_type}</TypographyP>,
    },
    {
      accessorKey: 'idNumber',
      header: 'Id Number',
      cell: ({ row }) => <TypographyP>{row.original.id_number}</TypographyP>,
    },
    {
      accessorKey: 'idExpiryDate',
      header: 'Expiry Date',
      cell: ({ row }) => (
        <TypographyP>{row.original.id_expiry_date}</TypographyP>
      ),
    },
    {
      accessorKey: 'country',
      header: 'Country',
      cell: ({ row }) => (
        <TypographyP>{row.original.country_of_issue}</TypographyP>
      ),
    },
    {
      accessorKey: 'province',
      header: 'Province',
      cell: ({ row }) => (
        <TypographyP>{row.original.province_of_issue}</TypographyP>
      ),
    },
    {
      accessorKey: 'birth_date',
      header: 'Birth Date',
      cell: ({ row }) => <TypographyP>{row.original.birth_date}</TypographyP>,
    },
    {
      accessorKey: 'postal_code',
      header: 'Postal Code',
      cell: ({ row }) => <TypographyP>{row.original.postal_code}</TypographyP>,
    },
    {
      accessorKey: 'address',
      header: 'Address',
      cell: ({ row }) => (
        <div>
          <TypographyP>{row.original.address}</TypographyP>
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
