import { TrendingUp } from 'lucide-react';
import type { CapacityUnmatchedSummaryType } from '../types/capacityUnmatchedSummary.type';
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
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-8 w-28" />
      <Skeleton className="h-6 w-24" />
    </CardHeader>
    <CardFooter className="flex-col items-start gap-1.5 text-sm">
      <Skeleton className="h-4 w-40" />
    </CardFooter>
  </Card>
);

const formatNumber = (value: number | undefined) => {
  return numberFormatter.format(value ?? 0);
};

// Removed coverage card; date range formatting helpers no longer needed

interface CapacityRangeSummaryCardsProps {
  data?: CapacityUnmatchedSummaryType;
  isLoading: boolean;
}

const CapacityRangeSummaryCards = ({
  data,
  isLoading,
}: CapacityRangeSummaryCardsProps) => {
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
          <CardDescription>Sum Buy Remaining (IRT)</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl text-[#2563EB]">
            {formatNumber(data?.sumBuyRemainingIrt)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUp />
              Aggregated buy side
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-2 text-muted-foreground">
            Buy capacity summed across the selected range.
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Sum Sell Remaining (IRT)</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl text-[#F97316]">
            {formatNumber(data?.sumSellRemainingIrt)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUp />
              Aggregated sell side
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-2 text-muted-foreground">
            Sell capacity summed across the selected range.
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Sum Net Unmatched (IRT)</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl text-[#16A34A]">
            {formatNumber(data?.sumNetUnmatchedIrt)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUp />
              Aggregated net
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-2 text-muted-foreground">
            Net unmatched difference for the entire range.
          </div>
        </CardFooter>
      </Card>

      {/* Coverage card removed per request */}
    </div>
  );
};

export default CapacityRangeSummaryCards;
