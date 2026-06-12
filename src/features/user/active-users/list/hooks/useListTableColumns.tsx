import { Ellipsis } from 'lucide-react';
import type { z } from 'zod';
import type { ColumnDef } from '@tanstack/react-table';
import type { userSchema } from '../../../shared/schemas/user.schema';
import type { UserType } from '../../../shared/types/user.type';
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
import { formatPhone } from '@/shared/utils/formatPhoneNumber';

type UseListTableColumnsProps = {
  onSelectDeleteOption?: (row: UserType) => void;
  onSelectEditOption?: (row: UserType) => void;
  onSelectDetailsOption?: (row: UserType) => void;
};

const useListTableColumns = ({
  onSelectDeleteOption,
  onSelectEditOption,
  onSelectDetailsOption,
}: UseListTableColumnsProps) => {
  const columns: Array<ColumnDef<z.infer<typeof userSchema>>> = [
    {
      accessorKey: 'firstName',
      header: 'First Name',
      cell: ({ row }) => {
        return <TypographyP>{row.original?.first_name}</TypographyP>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'lastName',
      header: 'Last Name',
      cell: ({ row }) => {
        return <TypographyP>{row.original?.last_name}</TypographyP>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'username',
      header: 'Username',
      cell: ({ row }) => {
        return <TypographyP>{row?.original?.username}</TypographyP>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => <TypographyP>{row.original?.email}</TypographyP>,
    },
    {
      accessorKey: 'mobileNumber',
      header: 'Mobile Number',
      cell: ({ row }) => (
        <TypographyP>
          {formatPhone(row.original?.mobile_number ?? '')}
        </TypographyP>
      ),
    },
    {
      accessorKey: 'national_code',
      header: 'National Code',
      cell: ({ row }) => (
        <TypographyP>{row.original?.national_code}</TypographyP>
      ),
    },
    {
      accessorKey: 'role',
      header: 'Role',
      cell: ({ row }) => (
        <>
          {row.original?.role?.map((role) => (
            <Badge variant="outline">{role}</Badge>
          ))}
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
              <DropdownMenuItem
                onSelect={() => onSelectDetailsOption?.(row.original)}
              >
                Details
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
