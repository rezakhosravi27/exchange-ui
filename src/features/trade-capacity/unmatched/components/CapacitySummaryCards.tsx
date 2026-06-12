import { TrendingDown, TrendingUp } from 'lucide-react';
import type { CapacityUnmatchedType } from '../types/capacityUnmatched.type';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const numberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});

const IndicatorSkeleton = () => (
  <Card className="@container/card">
    <CardHeader>
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-8 w-32" />
      <Skeleton className="h-6 w-20" />
    </CardHeader>
    <CardFooter className="flex-col items-start gap-1.5 text-sm">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-3 w-32" />
    </CardFooter>
  </Card>
);

const formatNumber = (value: number | undefined) =>
  numberFormatter.format(value ?? 0);

// Removed report timestamp card; date formatting helper no longer needed

interface CapacitySummaryCardsProps {
  data?: CapacityUnmatchedType;
  isLoading: boolean;
}

const CapacitySummaryCards = ({
  data,
  isLoading,
}: CapacitySummaryCardsProps) => {
  const netValue = data?.netUnmatchedIrt ?? 0;
  const netPositive = netValue >= 0;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <IndicatorSkeleton key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-3">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Total Buy Remaining (IRT)</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl text-[#2563EB]">
            {formatNumber(data?.totalBuyRemainingIrt)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUp />
              Total buy side capacity
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-2 text-muted-foreground">
            Remaining buy capacity for the selected date.
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Total Sell Remaining (IRT)</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl text-[#F97316]">
            {formatNumber(data?.totalSellRemainingIrt)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUp />
              Total sell side capacity
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-2 text-muted-foreground">
            Remaining sell capacity for the selected date.
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Net Unmatched (IRT)</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl text-[#16A34A]">
            {formatNumber(netValue)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              {netPositive ? <TrendingUp /> : <TrendingDown />}
              {netPositive ? 'Surplus (Buy > Sell)' : 'Deficit (Sell > Buy)'}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-2 text-muted-foreground">
            Buy minus sell capacity balance for the day.
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default CapacitySummaryCards;
