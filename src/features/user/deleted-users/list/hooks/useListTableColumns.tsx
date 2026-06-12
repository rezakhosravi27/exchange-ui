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
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

type UseListTableColumnsProps = {
  onSelectRestoreOption?: (row: UserType) => void;
};

const useListTableColumns = ({
  onSelectRestoreOption,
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
        <TypographyP>{row.original?.mobile_number}</TypographyP>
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
                onSelect={() => onSelectRestoreOption?.(row.original)}
              >
                Restore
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
