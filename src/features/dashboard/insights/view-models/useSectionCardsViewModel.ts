import { useMemo } from 'react';
import { format, subDays } from 'date-fns';
import { useInsightsIndicators } from '../services/getInsightsIndicators';
import type { PaginationState } from '@tanstack/react-table';
import { useTradeCapacityUnmatched } from '@/features/trade-capacity/unmatched/services/getTradeCapacityUnmatched';
import { useTradeCapacityUnmatchedSummary } from '@/features/trade-capacity/unmatched/services/getTradeCapacityUnmatchedSummary';
import { useGetCostumers } from '@/features/costumers/list/services/getCostumers';

const useSectionCardsViewModel = () => {
  const todayLabel = useMemo(() => new Date().toLocaleDateString(), []);
  const todayParam = useMemo(() => format(new Date(), 'yyyy-MM-dd'), []);

  const summaryRange = useMemo(() => {
    const toDate = new Date();
    const fromDate = subDays(toDate, 6);

    return {
      fromParam: format(fromDate, 'yyyy-MM-dd'),
      toParam: format(toDate, 'yyyy-MM-dd'),
      label: `${fromDate.toLocaleDateString()} - ${toDate.toLocaleDateString()}`,
    };
  }, []);

  // Queries
  const indicatorsQuery = useInsightsIndicators();
  const capacityQuery = useTradeCapacityUnmatched(todayParam);
  const capacitySummaryQuery = useTradeCapacityUnmatchedSummary(
    summaryRange.fromParam,
    summaryRange.toParam,
  );

  // Last 5 customers (backend sorted by recently added)
  const lastFivePagination: PaginationState = useMemo(
    () => ({ pageIndex: 0, pageSize: 5 }),
    [],
  );
  const lastCustomersQuery = useGetCostumers({
    pagination: lastFivePagination,
    filters: {},
  });

  const isInitialLoading =
    ((!indicatorsQuery.data && indicatorsQuery.isLoading) ||
      (!capacityQuery.data && capacityQuery.isLoading) ||
      (!capacitySummaryQuery.data && capacitySummaryQuery.isLoading)) ??
    false;

  const indicators = indicatorsQuery.data?.data;
  const customersIndicators = indicators?.customers;
  const tradeIndicators = indicators?.trade;

  const totalCustomers = customersIndicators?.total ?? 0;
  const transactionsToday = tradeIndicators?.transactions_today ?? 0;
  const buyCustomersCount =
    customersIndicators?.buy_customers ?? customersIndicators?.buyers ?? 0;
  const sellCustomersCount =
    customersIndicators?.sell_customers ?? customersIndicators?.sellers ?? 0;

  return {
    todayLabel,
    summaryRange,
    indicatorsQuery,
    capacityQuery,
    capacitySummaryQuery,
    lastCustomersQuery,
    capacityData: capacityQuery.data,
    capacitySummaryData: capacitySummaryQuery.data,
    isInitialLoading,
    isError: indicatorsQuery.isError,
    error: indicatorsQuery.error,
    totalCustomers,
    transactionsToday,
    buyCustomersCount,
    sellCustomersCount,
  };
};

export default useSectionCardsViewModel;
