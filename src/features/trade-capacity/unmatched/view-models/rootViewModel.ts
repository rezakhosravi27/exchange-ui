import { useCallback, useMemo, useState } from 'react';
import { format, subDays } from 'date-fns';
import type { DateRange } from 'react-day-picker';
import { useTradeCapacityUnmatched } from '../services/getTradeCapacityUnmatched';
import { useTradeCapacityUnmatchedSummary } from '../services/getTradeCapacityUnmatchedSummary';

const rootViewModel = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedRange, setSelectedRange] = useState<DateRange | undefined>(
    () => {
      const today = new Date();

      return {
        from: subDays(today, 6),
        to: today,
      };
    },
  );

  const formattedDate = useMemo(
    () => format(selectedDate, 'yyyy-MM-dd'),
    [selectedDate],
  );

  const formattedRange = useMemo(() => {
    if (!selectedRange?.from || !selectedRange?.to) {
      return undefined;
    }

    return {
      from: format(selectedRange.from, 'yyyy-MM-dd'),
      to: format(selectedRange.to, 'yyyy-MM-dd'),
    };
  }, [selectedRange]);

  const capacityQuery = useTradeCapacityUnmatched(formattedDate);
  const capacitySummaryQuery = useTradeCapacityUnmatchedSummary(
    formattedRange?.from,
    formattedRange?.to,
  );

  const handleDateChange = useCallback((date?: Date) => {
    if (date) {
      setSelectedDate(date);
    }
  }, []);

  const handleRangeChange = useCallback((range?: DateRange) => {
    setSelectedRange(range);
  }, []);

  return {
    date: {
      selectedDate,
      formattedDate,
      setSelectedDate: handleDateChange,
    },
    range: {
      selectedRange,
      formattedRange,
      setSelectedRange: handleRangeChange,
    },
    capacityQuery: {
      data: capacityQuery.data,
      isLoading: capacityQuery.isLoading,
      isFetching: capacityQuery.isFetching,
      isError: capacityQuery.isError,
      error: capacityQuery.error,
      refetch: capacityQuery.refetch,
    },
    summaryQuery: {
      data: capacitySummaryQuery.data,
      isLoading: capacitySummaryQuery.isLoading,
      isFetching: capacitySummaryQuery.isFetching,
      isError: capacitySummaryQuery.isError,
      error: capacitySummaryQuery.error,
      refetch: capacitySummaryQuery.refetch,
    },
  };
};

export default rootViewModel;
