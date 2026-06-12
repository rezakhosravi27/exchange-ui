import { useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, ReferenceLine, XAxis, YAxis } from 'recharts';
import type { CapacityUnmatchedBreakdown } from '../types/capacityUnmatchedBreakdown.type';
import type { ChartConfig } from '@/components/ui/chart';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const numberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});

const formatValue = (value: unknown) => {
  if (typeof value !== 'number') {
    return numberFormatter.format(Number(value ?? 0));
  }

  return numberFormatter.format(value);
};

const chartConfig: ChartConfig = {
  buyRemainingIrt: {
    label: 'Buy Remaining (IRT)',
    color: '#2563EB',
  },
  sellRemainingIrt: {
    label: 'Sell Remaining (IRT)',
    color: '#F97316',
  },
  netUnmatchedIrt: {
    label: 'Net Unmatched (IRT)',
    color: '#16A34A',
  },
};

type BreakdownSectionProps = {
  title: string;
  description: string;
  data: CapacityUnmatchedBreakdown['byCurrency'];
  isLoading: boolean;
  emptyMessage: string;
};

const BreakdownChartCard = ({
  title,
  description,
  data,
  isLoading,
  emptyMessage,
}: BreakdownSectionProps) => {
  const chartData = useMemo(() => {
    return data.map((item) => ({
      label: item.label,
      buyRemainingIrt: item.buyRemainingIrt,
      sellRemainingIrt: item.sellRemainingIrt,
      netUnmatchedIrt: item.netUnmatchedIrt,
    }));
  }, [data]);

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-[260px] w-full" />
        ) : chartData.length === 0 ? (
          <div className="flex h-[240px] items-center justify-center text-sm text-muted-foreground">
            {emptyMessage}
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-[260px] w-full"
          >
            <BarChart
              data={chartData}
              margin={{ top: 16, right: 24, bottom: 8, left: 0 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="4 4" />
              <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={24}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={80}
                tickFormatter={(value) => formatValue(value)}
              />
              <ChartTooltip
                cursor={{ fill: 'hsl(var(--muted) / 0.35)' }}
                content={
                  <ChartTooltipContent
                    formatter={(value, name) => {
                      const key = `${name}`;
                      const metadata = chartConfig[key];

                      return (
                        <div className="flex w-full items-center justify-between gap-4 text-xs">
                          <span className="text-muted-foreground">
                            {metadata?.label ?? key}
                          </span>
                          <span className="font-medium tabular-nums">
                            {formatValue(value)}
                          </span>
                        </div>
                      );
                    }}
                  />
                }
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar
                dataKey="buyRemainingIrt"
                fill="var(--color-buyRemainingIrt)"
                radius={[6, 6, 0, 0]}
              />
              <Bar
                dataKey="sellRemainingIrt"
                fill="var(--color-sellRemainingIrt)"
                radius={[6, 6, 0, 0]}
              />
              <Bar
                dataKey="netUnmatchedIrt"
                fill="var(--color-netUnmatchedIrt)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
};

interface CapacityBreakdownChartsProps {
  breakdown: CapacityUnmatchedBreakdown | undefined;
  isLoading: boolean;
}

const CapacityBreakdownCharts = ({
  breakdown,
  isLoading,
}: CapacityBreakdownChartsProps) => {
  const byCurrency = breakdown?.byCurrency ?? [];
  const urgent = breakdown?.urgent ?? [];

  return (
    <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2">
      <BreakdownChartCard
        title="By Currency"
        description="Buy, sell, and net unmatched amounts grouped by currency."
        data={byCurrency}
        isLoading={isLoading}
        emptyMessage="No currency breakdown available for the selected date."
      />
      <BreakdownChartCard
        title="Urgent Buckets"
        description="Exposure in urgent queues across buy, sell, and net positions."
        data={urgent}
        isLoading={isLoading}
        emptyMessage="No urgent breakdown available for the selected date."
      />
    </div>
  );
};

export default CapacityBreakdownCharts;
