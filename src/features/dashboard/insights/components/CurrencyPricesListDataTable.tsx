import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { RefreshCcw } from 'lucide-react';
import useCurrencyPricesTableColumns from '../hooks/useCurrencyPricesTableColumns';
import { useCurrencyPricesInsights } from '../services/getCurrencyPricesInsights';
import type { CurrencyPricesSchema } from '../schema/currencyPrices.schema';
import { TableSkeleton } from '@/shared/skeleton/TableSkeleton';
import { DataTable } from '@/components/composite';
import { TypographyH4 } from '@/components/ui/typography';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';

const CurrencyPricesListDataTable = () => {
  const { data, isLoading, isError, error, refetch, isFetching } =
    useCurrencyPricesInsights();
  const { columns } = useCurrencyPricesTableColumns();

  const table = useReactTable({
    data: data?.data || [],
    columns,
    manualPagination: true,
    getRowId: (row) => row?.base?.toString() || '',
    enableRowSelection: true,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isError) {
    return (
      <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
        {error instanceof Error
          ? error.message
          : 'Unable to load currency prices. Please try again later.'}
      </div>
    );
  }

  if (!data?.data.length) {
    return (
      <div className="rounded-lg border border-border/60 bg-background p-6 text-sm text-muted-foreground">
        No currency price insights available for the current filters.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-row justify-between align-middle">
        <TypographyH4>Currency Prices</TypographyH4>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" onClick={() => refetch()}>
              <RefreshCcw className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Refresh to see the latest prices</p>
          </TooltipContent>
        </Tooltip>
      </div>
      {isLoading || (isFetching && <TableSkeleton />)}
      {!isLoading && !isFetching && (
        <DataTable<typeof CurrencyPricesSchema>
          table={table}
          showPagination={false}
        />
      )}
    </div>
  );
};

export default CurrencyPricesListDataTable;
