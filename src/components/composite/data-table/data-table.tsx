import { flexRender } from '@tanstack/react-table';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  InboxIcon,
} from 'lucide-react';
import type { DataTableProps } from './data-table.types';
import type { AnyZodObject } from 'zod';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';

export function DataTable<T extends AnyZodObject>({
  table,
  loading = false,
  showPagination = true,
}: DataTableProps<T>) {
  const visibleColumns = table.getVisibleLeafColumns();
  const columnCount = visibleColumns.length || 1;
  const skeletonColumns = visibleColumns.length
    ? visibleColumns
    : table.getAllLeafColumns();
  const pageIndex = table.getState().pagination.pageIndex + 1;
  const pageCount = table.getPageCount();
  const displayPageCount = pageCount > 0 ? pageCount : '—';

  return (
    <div className="rounded-xl border border-border/60 bg-card/60 shadow-sm backdrop-blur">
      <div className="relative">
        <Table className="min-w-full">
          <TableHeader className="sticky top-0 z-10 bg-muted/70 backdrop-blur">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-border/40">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground first:rounded-ss-xl last:rounded-se-xl"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className="bg-background/60">
            {loading ? (
              Array.from({ length: 5 }).map((_, rowIndex) => (
                <TableRow
                  key={`skeleton-${rowIndex}`}
                  className="border-border/30"
                  data-state="loading"
                >
                  {skeletonColumns.map((column, cellIndex) => (
                    <TableCell
                      key={`skeleton-${rowIndex}-${column.id ?? cellIndex}`}
                    >
                      <Skeleton className="h-4 w-full max-w-[160px]" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-border/20 odd:bg-background even:bg-muted/20 hover:bg-muted/40"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="py-2 text-sm text-foreground"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow className="border-border/30">
                <TableCell colSpan={columnCount} className="py-12">
                  <div className="flex flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
                    <InboxIcon className="size-8 text-muted-foreground/70" />
                    <p className="font-medium text-foreground">
                      No results to display
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Adjust your filters or add a new record to see data here.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {showPagination && (
        <div className="flex flex-col gap-4 border-t border-border/50 bg-muted/30 px-4 py-3 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
          {table.getIsSomeRowsSelected() && (
            <div className="text-sm font-medium text-foreground/80">
              {table.getSelectedRowModel().rows.length} selected
            </div>
          )}

          <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="hidden items-center gap-2 text-xs text-muted-foreground lg:flex">
              <Label htmlFor="rows-per-page" className="text-sm font-medium">
                Rows per page
              </Label>
              <Select
                value={`${table.getState().pagination.pageSize}`}
                onValueChange={(value) => table.setPageSize(Number(value))}
              >
                <SelectTrigger className="w-20" id="rows-per-page">
                  <SelectValue
                    placeholder={table.getState().pagination.pageSize}
                  />
                </SelectTrigger>
                <SelectContent side="top">
                  {[10, 20].map((pageSize) => (
                    <SelectItem key={pageSize} value={`${pageSize}`}>
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex w-full flex-1 items-center justify-center text-sm font-semibold text-foreground lg:justify-center">
              Page {pageIndex} of {displayPageCount}
            </div>

            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex"
                onClick={() => table?.setPageIndex(0)}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">Go to first page</span>
                <ChevronsLeftIcon />
              </Button>
              <Button
                variant="outline"
                className="size-8"
                size="icon"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">Go to previous page</span>
                <ChevronLeftIcon />
              </Button>
              <Button
                variant="outline"
                className="size-8"
                size="icon"
                onClick={() => table?.nextPage()}
                disabled={!table?.getCanNextPage()}
              >
                <span className="sr-only">Go to next page</span>
                <ChevronRightIcon />
              </Button>
              <Button
                variant="outline"
                className="hidden size-8 lg:flex"
                size="icon"
                onClick={() => table?.setPageIndex(table?.getPageCount() - 1)}
                disabled={!table.getCanNextPage()}
              >
                <span className="sr-only">Go to last page</span>
                <ChevronsRightIcon />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
