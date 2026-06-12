import { useState, type ComponentProps, type ReactNode } from 'react';
import DateObject from 'react-date-object';
import gregorian from 'react-date-object/calendars/gregorian';
import gregorian_en from 'react-date-object/locales/gregorian_en';
import { Loader2, Share } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import DatePicker from '@/components/composite/date-picker/date-picker';
import { Input } from '@/components/ui/input';
import { cn } from '@/shared/utils/classnames';

import { useExportTradeTransactions } from '../services/exportTradeTransactions';
import type { ExportTradeTransactionsRequestType } from '../../list/types/exportTradeTransactionsRequest.type';
import type { FiltersFormType } from '../../list/types/filtersForm.type';

type TradeTransactionsExportBarProps = {
  params?: Partial<FiltersFormType>;
  className?: string;
  buttonVariant?: ComponentProps<typeof Button>['variant'];
  buttonSize?: ComponentProps<typeof Button>['size'];
  buttonClassName?: string;
  buttonLabel?: string;
  extraActions?: ReactNode;
};

export const TradeTransactionsExportBar = ({
  params = {},
  className,
  buttonVariant = 'outline',
  buttonSize,
  buttonClassName,
  buttonLabel = 'Export',
  extraActions,
}: TradeTransactionsExportBarProps) => {
  const exportMutation = useExportTradeTransactions();
  const [fromDate, setFromDate] = useState<DateObject | null>(null);
  const [toDate, setToDate] = useState<DateObject | null>(null);
  const [customerId, setCustomerId] = useState('');
  const [status, setStatus] = useState('');
  const [direction, setDirection] = useState('');
  const [currency, setCurrency] = useState('');

  const toJsDate = (value: DateObject | null): Date | undefined =>
    value && value.toDate ? (value.toDate() as Date) : undefined;

  const handleExport = async () => {
    if (!fromDate || !toDate) {
      toast.error('Please select both start and end dates.');
      return;
    }

    if (fromDate.valueOf() > toDate.valueOf()) {
      toast.error('Start date must be before the end date.');
      return;
    }

    const filters: FiltersFormType = {
      ...params,
      include_accounts: true,
      from_date: toJsDate(fromDate),
      to_date: toJsDate(toDate),
      customer_id: customerId || undefined,
      currency: currency || undefined,
      // keep optional fields undefined if empty
      accountable_id: params?.accountable_id,
      accountable_type: params?.accountable_type,
      direction: (direction === '1' || direction === '2'
        ? Number(direction)
        : params?.direction) as FiltersFormType['direction'],
    };

    const payload: ExportTradeTransactionsRequestType = {
      pagination: { pageIndex: 0, pageSize: 10 },
      filters,
    };

    try {
      const result = await exportMutation.mutateAsync(payload);

      // API returns a link payload inside result.data
      if (result?.data?.url) {
        toast.success('Export started. The file will download shortly.');
        const anchor = document.createElement('a');
        anchor.href = result.data.url;
        anchor.target = '_blank';
        anchor.rel = 'noopener';
        anchor.style.display = 'none';
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        return;
      }
      // Fallback
      toast.success('Export request submitted. Check the generated link.');
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to generate export. Please try again later.';
      toast.error(message);
    }
  };

  const isPending = exportMutation.isPending;

  return (
    <div
      className={cn(
        'flex flex-wrap items-end gap-3 rounded-xl border border-border/60 bg-card/80 p-4 shadow-sm backdrop-blur-sm transition-colors sm:flex-row',
        className,
      )}
    >
      <div className="flex min-w-[180px] flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          From Date
        </span>
        <DatePicker
          value={fromDate}
          onChange={(value) => {
            setFromDate(value instanceof DateObject ? value : null);
          }}
          placeholder="YYYY-MM-DD"
          displayFormat="YYYY-MM-DD"
          calendar={gregorian}
          locale={gregorian_en}
          portal
        />
      </div>
      <div className="flex min-w-[180px] flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          To Date
        </span>
        <DatePicker
          value={toDate}
          onChange={(value) => {
            setToDate(value instanceof DateObject ? value : null);
          }}
          placeholder="YYYY-MM-DD"
          displayFormat="YYYY-MM-DD"
          calendar={gregorian}
          locale={gregorian_en}
          portal
        />
      </div>
      <div className="flex min-w-[140px] flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Customer ID
        </span>
        <Input
          value={customerId}
          onChange={(event) => setCustomerId(event.target.value)}
          placeholder="e.g. 9"
        />
      </div>
      <div className="flex min-w-[140px] flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Status
        </span>
        <Input
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          placeholder="Optional"
        />
      </div>
      <div className="flex min-w-[140px] flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Direction
        </span>
        <Input
          value={direction}
          onChange={(event) => setDirection(event.target.value)}
          placeholder="Optional"
        />
      </div>
      <div className="flex min-w-[140px] flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Currency
        </span>
        <Input
          value={currency}
          onChange={(event) => setCurrency(event.target.value)}
          placeholder="Optional"
        />
      </div>
      <div className="flex flex-1 flex-wrap items-center justify-end gap-2 sm:flex-nowrap">
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setFromDate(null);
            setToDate(null);
            setCustomerId('');
            setStatus('');
            setDirection('');
            setCurrency('');
          }}
          disabled={isPending}
          className="hidden sm:inline-flex"
        >
          Clear
        </Button>
        {extraActions ? <div className="flex items-center gap-2">{extraActions}</div> : null}
        <Button
          onClick={() => void handleExport()}
          variant={buttonVariant}
          size={buttonSize}
          className={cn('min-w-[110px]', buttonClassName)}
          disabled={isPending}
        >
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Generating…
            </>
          ) : (
            <>
              <Share className="size-4" /> {buttonLabel}
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default TradeTransactionsExportBar;
