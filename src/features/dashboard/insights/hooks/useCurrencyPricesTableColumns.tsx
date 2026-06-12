import { BadgeCheckIcon, XCircleIcon } from 'lucide-react';
import type { z } from 'zod';
import type { ColumnDef } from '@tanstack/react-table';
import type { CurrencyPricesSchema } from '../schema/currencyPrices.schema';
import { TypographyP } from '@/components/ui/typography';
import { Badge } from '@/components/ui/badge';

const useCurrencyPricesTableColumns = () => {
  const columns: Array<ColumnDef<z.infer<typeof CurrencyPricesSchema>>> = [
    {
      accessorKey: 'base',
      header: 'Currency',
      cell: ({ row }) => {
        const base = row.original?.base;
        return (
          <div className="flex items-center gap-2">
            <TypographyP className="font-medium">{base}</TypographyP>
          </div>
        );
      },
      enableHiding: false,
    },
    {
      accessorKey: 'base_fa',
      header: 'Name (Fa)',
      cell: ({ row }) => (
        <TypographyP className="text-muted-foreground">
          {row.original?.base_fa}
        </TypographyP>
      ),
      enableHiding: false,
    },
    {
      accessorKey: 'rate',
      header: 'Rate',
      cell: ({ row }) => (
        <TypographyP className="font-semibold text-emerald-600 dark:text-emerald-400">
          {row?.original?.rate?.toLocaleString()}
        </TypographyP>
      ),
      enableHiding: false,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) =>
        row.original?.status === 'success' ? (
          <Badge
            variant="secondary"
            className="flex items-center gap-1 bg-emerald-500 text-white dark:bg-emerald-600"
          >
            <BadgeCheckIcon className="size-4" />
            Success
          </Badge>
        ) : (
          <Badge
            variant="destructive"
            className="flex items-center gap-1 bg-red-500 text-white"
          >
            <XCircleIcon className="size-4" />
            Failed
          </Badge>
        ),
    },
    {
      accessorKey: 'source_market',
      header: 'Source Market',
      cell: ({ row }) => (
        <Badge variant="outline" className="text-xs">
          {row?.original?.source_market}
        </Badge>
      ),
      enableHiding: false,
    },
  ];

  return { columns };
};

export default useCurrencyPricesTableColumns;
