import { Link } from '@tanstack/react-router';
import { TrendingUp } from 'lucide-react';
import useSectionCardsViewModel from '../view-models/useSectionCardsViewModel';
import RecentlyJoinedCustomersCard from './RecentlyJoinedCustomersCard';
import BuySellCustomersCard from './BuySellCustomersCard';
import CapacityMetricCard from './CapacityMetricCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const formatNumber = (value?: number) => {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '—';
  }

  return value.toLocaleString();
};

export function SectionCards() {
  const vm = useSectionCardsViewModel();

  // Remove global skeleton; each card renders its own skeleton to match layout

  if (vm.isError) {
    return (
      <div className="flex flex-col gap-2 rounded-lg border border-destructive/40 bg-destructive/5 p-6 text-destructive">
        <p className="text-base font-medium">
          Unable to load dashboard indicators.
        </p>
        <p className="text-sm opacity-80">
          {vm.error instanceof Error
            ? vm.error.message
            : 'Please try again later.'}
        </p>
      </div>
    );
  }

  const todayLabel = vm.todayLabel;
  const totalCustomers = vm.totalCustomers;
  const transactionsToday = vm.transactionsToday;
  const capacityData = vm.capacityData;
  const capacitySummaryData = vm.capacitySummaryData;
  const summaryRange = vm.summaryRange;

  const capacityCards = [
    {
      key: 'total-buy',
      title: 'Total Buy Remaining (IRT)',
      value: capacityData?.totalBuyRemainingIrt,
      description: 'Remaining buy-side capacity for today.',
      badge: `As of ${todayLabel}`,
      state: {
        isLoading: vm.capacityQuery.isLoading && !capacityData,
        isError: vm.capacityQuery.isError,
        error:
          vm.capacityQuery.error instanceof Error
            ? vm.capacityQuery.error.message
            : 'Unable to load buy capacity.',
      },
    },
    {
      key: 'total-sell',
      title: 'Total Sell Remaining (IRT)',
      value: capacityData?.totalSellRemainingIrt,
      description: 'Remaining sell-side capacity for today.',
      badge: `As of ${todayLabel}`,
      state: {
        isLoading: vm.capacityQuery.isLoading && !capacityData,
        isError: vm.capacityQuery.isError,
        error:
          vm.capacityQuery.error instanceof Error
            ? vm.capacityQuery.error.message
            : 'Unable to load sell capacity.',
      },
    },
    {
      key: 'total-net',
      title: 'Net Unmatched (IRT)',
      value: capacityData?.netUnmatchedIrt,
      description: 'Net unmatched exposure for today.',
      badge: `As of ${todayLabel}`,
      state: {
        isLoading: vm.capacityQuery.isLoading && !capacityData,
        isError: vm.capacityQuery.isError,
        error:
          vm.capacityQuery.error instanceof Error
            ? vm.capacityQuery.error.message
            : 'Unable to load net capacity.',
      },
    },
    {
      key: 'sum-buy',
      title: 'Sum Buy Remaining (IRT)',
      value: capacitySummaryData?.sumBuyRemainingIrt,
      description: `Aggregated buy capacity for ${summaryRange.label}.`,
      badge: summaryRange.label,
      state: {
        isLoading: vm.capacitySummaryQuery.isLoading && !capacitySummaryData,
        isError: vm.capacitySummaryQuery.isError,
        error:
          vm.capacitySummaryQuery.error instanceof Error
            ? vm.capacitySummaryQuery.error.message
            : 'Unable to load aggregated buy capacity.',
      },
    },
    {
      key: 'sum-sell',
      title: 'Sum Sell Remaining (IRT)',
      value: capacitySummaryData?.sumSellRemainingIrt,
      description: `Aggregated sell capacity for ${summaryRange.label}.`,
      badge: summaryRange.label,
      state: {
        isLoading: vm.capacitySummaryQuery.isLoading && !capacitySummaryData,
        isError: vm.capacitySummaryQuery.isError,
        error:
          vm.capacitySummaryQuery.error instanceof Error
            ? vm.capacitySummaryQuery.error.message
            : 'Unable to load aggregated sell capacity.',
      },
    },
    {
      key: 'sum-net',
      title: 'Sum Net Unmatched (IRT)',
      value: capacitySummaryData?.sumNetUnmatchedIrt,
      description: `Aggregated net unmatched exposure for ${summaryRange.label}.`,
      badge: summaryRange.label,
      state: {
        isLoading: vm.capacitySummaryQuery.isLoading && !capacitySummaryData,
        isError: vm.capacitySummaryQuery.isError,
        error:
          vm.capacitySummaryQuery.error instanceof Error
            ? vm.capacitySummaryQuery.error.message
            : 'Unable to load aggregated net capacity.',
      },
    },
  ];

  const capacityRow1 = capacityCards.slice(0, 3);
  const capacityRow2 = capacityCards.slice(3, 6);

  return (
    <div className="flex flex-col gap-4">
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @3xl/main:grid-cols-2">
        <RecentlyJoinedCustomersCard
          totalCustomers={totalCustomers}
          isLoading={vm.lastCustomersQuery.isLoading}
          isError={Boolean(vm.lastCustomersQuery.isError)}
          customers={(vm.lastCustomersQuery.data?.data || []).map((c) => ({
            id: c.id,
            first_name: c.first_name,
            last_name: c.last_name,
            created_at: c.created_at,
          }))}
          href="/customers"
          linkLabel="View all"
        />
        <BuySellCustomersCard
          buyCustomers={vm.buyCustomersCount}
          sellCustomers={vm.sellCustomersCount}
          todayLabel={todayLabel}
          href="/transactions"
          linkLabel="View transactions"
        />
      </div>
      {/* Row 2: first three capacity cards */}
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs grid grid-cols-1 @3xl/main:grid-cols-3">
        {capacityRow1.map((metric) => (
          <CapacityMetricCard
            key={metric.key}
            title={metric.title}
            value={metric.value}
            description={metric.description}
            badge={metric.badge}
            state={metric.state}
            href="/capacity"
            linkLabel="Open"
          />
        ))}
      </div>

      {/* Row 3: next three capacity cards */}
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @3xl/main:grid-cols-3">
        {capacityRow2.map((metric) => (
          <CapacityMetricCard
            key={metric.key}
            title={metric.title}
            value={metric.value}
            description={metric.description}
            badge={metric.badge}
            state={metric.state}
          />
        ))}
      </div>

      {/* Row 4: transactions card */}
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs">
        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Transactions</CardDescription>
            {vm.indicatorsQuery?.isLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {formatNumber(transactionsToday)}
              </CardTitle>
            )}
            <CardAction>
              <Badge variant="outline" className="hidden lg:block">
                <TrendingUp />{' '}
                {transactionsToday > 0
                  ? `+${formatNumber(transactionsToday)} today`
                  : 'No trades today'}
              </Badge>
              <Button asChild variant="outline" size="sm">
                <Link to="/transactions">Open</Link>
              </Button>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
              {transactionsToday > 0
                ? 'Active trading happening'
                : 'No activity yet today'}
              <TrendingUp className="size-4" />
            </div>
            <div className="text-muted-foreground">
              Transactions recorded for today.
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
