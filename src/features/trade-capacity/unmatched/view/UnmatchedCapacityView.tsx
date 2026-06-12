import { useState } from 'react';
import { AlertCircle, ChevronDownIcon, Loader2, RefreshCcw } from 'lucide-react';
import { differenceInCalendarDays, subDays } from 'date-fns';
// date-fns not required for dashboard-style labels
import rootViewModel from '../view-models/rootViewModel';
import CapacitySummaryCards from '../components/CapacitySummaryCards';
import CapacityRangeSummaryCards from '../components/CapacityRangeSummaryCards';
import CapacityBreakdownCharts from '../components/CapacityBreakdownCharts';
import type { DateRange } from 'react-day-picker';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
 

const UnmatchedCapacityView = () => {
  const { date, range, capacityQuery, summaryQuery } = rootViewModel();
  const selectedRange = range.selectedRange;
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isRangeCalendarOpen, setIsRangeCalendarOpen] = useState(false);

  const handleDateSelect = (nextDate?: Date) => {
    if (!nextDate) {
      return;
    }

    date.setSelectedDate(nextDate);
    setIsCalendarOpen(false);
  };

  const handleRangeSelect = (nextRange?: DateRange) => {
    range.setSelectedRange(nextRange);

    if (nextRange?.from && nextRange?.to) {
      setIsRangeCalendarOpen(false);
    }
  };

  const handleRefresh = () => {
    void capacityQuery.refetch();
    void summaryQuery.refetch();
  };

  const applyPresetRange = (days: number) => {
    const today = new Date();
    const from = subDays(today, days - 1);
    handleRangeSelect({ from, to: today });
  };

  const activePreset = (() => {
    const from = selectedRange?.from;
    const to = selectedRange?.to;

    if (from && to) {
      const days = Math.abs(differenceInCalendarDays(to, from)) + 1;
      if (days === 7) return '7d';
      if (days === 30) return '30d';
      if (days === 90) return '90d';
    }

    return undefined;
  })();

  // Range label is built inline in the dashboard-style button

  const showSkeleton = !capacityQuery.data && capacityQuery.isLoading;
  const showSummarySkeleton = !summaryQuery.data && summaryQuery.isLoading;
  const isRefreshing = capacityQuery.isFetching || summaryQuery.isFetching;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/60 bg-card/60 p-4 shadow-[0_0_30px_-12px_rgba(99,102,241,.35)] backdrop-blur supports-[backdrop-filter]:bg-card/40">
        <div className="space-y-1">
          <h1 className="bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-400 bg-clip-text text-2xl font-semibold text-transparent drop-shadow-[0_0_12px_rgba(34,211,238,.35)]">Capacity</h1>
          <p className="text-muted-foreground text-sm">
            Daily unmatched capacity plus aggregated range summary from the
            trade API.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                id="date"
                className="w-46 justify-between font-normal border-border/60 bg-card/40 shadow-[0_0_0_1px_rgba(99,102,241,.25)] hover:bg-card/60 hover:shadow-[0_0_20px_rgba(56,189,248,.25)]"
              >
                {date.selectedDate
                  ? date.selectedDate.toLocaleDateString()
                  : 'Select date'}
                <ChevronDownIcon className="transition-colors group-hover:text-sky-400" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={date.selectedDate}
                captionLayout="dropdown"
                onSelect={handleDateSelect}
                disabled={{ after: new Date() }}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="border-border/60 bg-card/40 shadow-[0_0_0_1px_rgba(99,102,241,.25)] hover:bg-card/60 hover:shadow-[0_0_20px_rgba(56,189,248,.25)]"
          >
            {isRefreshing ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <RefreshCcw className="mr-2 size-4" />
            )}
            Refresh
          </Button>
        </div>
      </div>

      {capacityQuery.isError && (
        <Alert variant="destructive">
          <AlertCircle className="mt-1" />
          <AlertTitle>Unable to load capacity data</AlertTitle>
          <AlertDescription className="flex items-center gap-3">
            <span>
              {capacityQuery.error instanceof Error
                ? capacityQuery.error.message
                : 'Please try again later.'}
            </span>
            <Button size="sm" variant="secondary" onClick={handleRefresh}>
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <CapacitySummaryCards
        data={capacityQuery.data}
        isLoading={showSkeleton}
      />

      <div className="space-y-4 rounded-2xl border border-border/60 bg-card/60 p-4 shadow-[0_0_30px_-12px_rgba(59,130,246,.25)] backdrop-blur supports-[backdrop-filter]:bg-card/40">
        <div className="space-y-1">
          <h2 className="bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-400 bg-clip-text text-xl font-semibold text-transparent drop-shadow-[0_0_10px_rgba(56,189,248,.35)]">Breakdown</h2>
          <p className="text-muted-foreground text-sm">
            Visual breakdown of unmatched capacity across currencies and urgent
            buckets.
          </p>
        </div>

        <CapacityBreakdownCharts
          breakdown={capacityQuery.data?.breakdown}
          isLoading={showSkeleton}
        />
      </div>

      <div className="space-y-4 rounded-2xl border border-border/60 bg-card/60 p-4 shadow-[0_0_30px_-12px_rgba(99,102,241,.35)] backdrop-blur supports-[backdrop-filter]:bg-card/40">
        <div className="space-y-1 w-full">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-400 bg-clip-text text-xl font-semibold text-transparent drop-shadow-[0_0_10px_rgba(56,189,248,.35)]">Aggregated summary</h2>

            <Popover open={isRangeCalendarOpen} onOpenChange={setIsRangeCalendarOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  id="dates"
                  className="w-46 justify-between font-normal border-border/60 bg-card/40 shadow-[0_0_0_1px_rgba(99,102,241,.25)] hover:bg-card/60 hover:shadow-[0_0_20px_rgba(56,189,248,.25)]"
                >
                  {selectedRange?.from && selectedRange?.to
                    ? `${selectedRange.from.toLocaleDateString()} - ${selectedRange.to.toLocaleDateString()}`
                    : 'Select date'}
                  <ChevronDownIcon className="transition-colors group-hover:text-sky-400" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="range"
                  selected={selectedRange}
                  captionLayout="dropdown"
                  onSelect={handleRangeSelect}
                  disabled={{ after: new Date() }}
                  numberOfMonths={2}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            
            <div className="hidden gap-2 @[767px]/main:flex">
              <Button
                size="sm"
                variant={activePreset === '7d' ? 'secondary' : 'ghost'}
                className="border-border/60 shadow-[0_0_0_1px_rgba(99,102,241,.25)] hover:shadow-[0_0_18px_rgba(56,189,248,.25)]"
                onClick={() => applyPresetRange(7)}
              >
                7d
              </Button>
              <Button
                size="sm"
                variant={activePreset === '30d' ? 'secondary' : 'ghost'}
                className="border-border/60 shadow-[0_0_0_1px_rgba(99,102,241,.25)] hover:shadow-[0_0_18px_rgba(56,189,248,.25)]"
                onClick={() => applyPresetRange(30)}
              >
                30d
              </Button>
              <Button
                size="sm"
                variant={activePreset === '90d' ? 'secondary' : 'ghost'}
                className="border-border/60 shadow-[0_0_0_1px_rgba(99,102,241,.25)] hover:shadow-[0_0_18px_rgba(56,189,248,.25)]"
                onClick={() => applyPresetRange(90)}
              >
                90d
              </Button>
            </div>
          </div>

          <p className="text-muted-foreground text-sm">
            Summed unmatched capacity metrics for the selected date range.
          </p>
        </div>

        {summaryQuery.isError && (
          <Alert variant="destructive">
            <AlertCircle className="mt-1" />
            <AlertTitle>Unable to load summary data</AlertTitle>
            <AlertDescription className="flex items-center gap-3">
              <span>
                {summaryQuery.error instanceof Error
                  ? summaryQuery.error.message
                  : 'Please try again later.'}
              </span>
              <Button size="sm" variant="secondary" onClick={handleRefresh}>
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        )}

        <CapacityRangeSummaryCards
          data={summaryQuery.data}
          isLoading={showSummarySkeleton}
        />
      </div>
    </div>
  );
};

export default UnmatchedCapacityView;
