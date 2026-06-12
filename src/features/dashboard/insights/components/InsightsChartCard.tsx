import DateObject from 'react-date-object';
import gregorian from 'react-date-object/calendars/gregorian';
import gregorian_en from 'react-date-object/locales/gregorian_en';
import * as React from 'react';
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';
import { ChevronDownIcon } from 'lucide-react';
import type { UseQueryResult } from '@tanstack/react-query';
import type { ChartConfig } from '@/components/ui/chart';
import type { DateRange } from 'react-day-picker';
import type {
  InsightsChartModel,
  InsightsChartParams,
} from '../types/insightsChart.type';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Skeleton } from '@/components/ui/skeleton';
import { useIsMobile } from '@/hooks/use-mobile';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';

type PresetRange = '7d' | '30d' | '90d';
type TimeRange = PresetRange | 'custom';

const PRESET_RANGE_DAYS: Record<PresetRange, number> = {
  '7d': 7,
  '30d': 30,
  '90d': 90,
};

const DEFAULT_COLOR_PALETTE = [
  '#32cdd1',
  '#32cdd1',
  '#32cdd1',
  '#32cdd1',
  '#32cdd1',
];

type UseInsightsChartHook = (
  params: InsightsChartParams,
  options?: {
    enabled?: boolean;
  },
) => UseQueryResult<InsightsChartModel>;

const buildDateObject = (date: Date) =>
  new DateObject({
    date,
    calendar: gregorian,
    locale: gregorian_en,
  });

const createPresetRange = (days: number) => {
  const now = new Date();
  const start = new Date(now);
  start.setDate(start.getDate() - (days - 1));

  return {
    start: buildDateObject(start),
    end: buildDateObject(now),
  };
};

const formatDateForApi = (value: DateObject | null | undefined) => {
  const jsDate = value?.toDate?.();

  if (!jsDate) {
    return undefined;
  }

  const normalized = new Date(
    jsDate.getTime() - jsDate.getTimezoneOffset() * 60_000,
  );

  return normalized.toISOString().slice(0, 10);
};

const formatDateLabel = (value: DateObject | null | undefined) => {
  if (!value) {
    return undefined;
  }

  const jsDate = value.toDate?.();

  if (!jsDate || Number.isNaN(jsDate.getTime())) {
    return undefined;
  }

  if (typeof value.format === 'function') {
    return value.format('YYYY/MM/DD');
  }

  return undefined;
};

const formatIsoDateLabel = (value: string) => {
  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const toTitleCase = (value: string) =>
  value
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(^|\s)\S/g, (match) => match.toUpperCase());

const sanitizeGradientId = (value: string) =>
  value.replace(/[^a-zA-Z0-9]/g, '-');

type InsightsChartCardProps = {
  title: string;
  useChart: UseInsightsChartHook;
  colorPalette?: Array<string>;
  rangePlaceholder?: string;
  chooseRangeMessage?: string;
  emptyDataMessage?: string;
  loadingLabel?: string;
};

function formatDate(date: Date | undefined) {
  if (!date) return undefined;
  return date.toISOString().split('T')[0];
}

export function InsightsChartCard({
  title,
  useChart,
  colorPalette = DEFAULT_COLOR_PALETTE,
  chooseRangeMessage = 'Choose start and end dates to load the chart.',
  emptyDataMessage = 'No data returned for the selected range.',
  rangePlaceholder = 'Select a date range to load insights',
}: InsightsChartCardProps) {
  const isMobile = useIsMobile();
  const initialRange = React.useMemo(() => createPresetRange(90), []);

  const today = new Date();
  const threeMonthsAgo = new Date();
  threeMonthsAgo.setMonth(today.getMonth() - 3);

  const [range, setRange] = React.useState<DateRange | undefined>({
    from: threeMonthsAgo,
    to: today,
  });

  const [timeRange, setTimeRange] = React.useState<TimeRange>('90d');
  const [startDate, setStartDate] = React.useState<DateObject | null>(
    initialRange.start,
  );
  const [endDate, setEndDate] = React.useState<DateObject | null>(
    initialRange.end,
  );

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange((prev) => (prev === 'custom' ? prev : '7d'));
    }
  }, [isMobile]);

  React.useEffect(() => {
    if (timeRange === 'custom') {
      return;
    }

    const presetDays = PRESET_RANGE_DAYS[timeRange];

    if (!presetDays) {
      return;
    }

    const preset = createPresetRange(presetDays);
    setStartDate(preset.start);
    setEndDate(preset.end);
  }, [timeRange]);

  const apiStartDate = React.useMemo(
    () => formatDateForApi(startDate),
    [startDate],
  );
  const apiEndDate = React.useMemo(() => formatDateForApi(endDate), [endDate]);

  const { data, isLoading, isFetching, isError, error } = useChart({
    startDate: formatDate(range?.from),
    endDate: formatDate(range?.to),
  });

  const chartPoints = data?.points ?? [];
  const series = data?.series ?? [];

  const chartConfig = React.useMemo<ChartConfig>(() => {
    const config: ChartConfig = {};

    series.forEach((key, index) => {
      config[key] = {
        label: toTitleCase(key),
        color: colorPalette[index % colorPalette.length],
      };
    });

    return config;
  }, [colorPalette, series]);

  const isPending = (isLoading && !data) || isFetching;

  const rangeLabel = React.useMemo(() => {
    const startLabel = formatDateLabel(startDate);
    const endLabel = formatDateLabel(endDate);

    if (startLabel && endLabel) {
      return `${startLabel} - ${endLabel}`;
    }

    return rangePlaceholder;
  }, [endDate, rangePlaceholder, startDate]);

  const errorMessage = React.useMemo(() => {
    if (!isError) {
      return undefined;
    }

    if (error instanceof Error) {
      return error.message;
    }

    return 'Unable to load chart data. Please try again later.';
  }, [error, isError]);

  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card  *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs w-full">
      <Card className="@container/card">
        <CardHeader className="px-0">
          <CardTitle>{title}</CardTitle>
          <CardDescription>{rangeLabel}</CardDescription>
          <CardAction className="flex flex-col @[767px]/card:flex-row @[767px]/card:items-center @[767px]/card:justify-between">
            <div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    id="dates"
                    className="w-46 justify-between font-normal"
                  >
                    {range?.from && range?.to
                      ? `${range.from.toLocaleDateString()} - ${range.to.toLocaleDateString()}`
                      : 'Select date'}
                    <ChevronDownIcon />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto overflow-hidden p-0"
                  align="start"
                >
                  <Calendar
                    mode="range"
                    selected={range}
                    captionLayout="dropdown"
                    onSelect={(range) => {
                      setRange(range);
                    }}
                    disabled={{ after: new Date() }}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </CardAction>
        </CardHeader>
        <CardContent className="px-0 pt-4 sm:px-0 sm:pt-6">
          {!apiStartDate || !apiEndDate ? (
            <div className="flex h-[250px] items-center justify-center text-sm text-muted-foreground">
              {chooseRangeMessage}
            </div>
          ) : isPending ? (
            <Skeleton className="h-[250px] w-full" />
          ) : isError ? (
            <div className="flex h-[250px] items-center justify-center text-sm text-destructive">
              {errorMessage}
            </div>
          ) : !chartPoints.length || !series.length ? (
            <div className="flex h-[250px] items-center justify-center text-sm text-muted-foreground">
              {emptyDataMessage}
            </div>
          ) : (
            <ChartContainer
              config={chartConfig}
              className="aspect-auto h-[250px] w-full"
            >
              <AreaChart data={chartPoints}>
                <defs>
                  {series.map((key) => {
                    const gradientId = `fill-${sanitizeGradientId(key)}`;
                    const colorVar = `var(--color-${key})`;

                    return (
                      <linearGradient
                        key={gradientId}
                        id={gradientId}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor={colorVar}
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor={colorVar}
                          stopOpacity={0.1}
                        />
                      </linearGradient>
                    );
                  })}
                </defs>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={32}
                  tickFormatter={formatIsoDateLabel}
                />
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      labelFormatter={formatIsoDateLabel}
                      indicator="dot"
                    />
                  }
                />
                {series.map((key) => {
                  const gradientId = `fill-${sanitizeGradientId(key)}`;
                  const colorVar = `var(--color-${key})`;

                  return (
                    <Area
                      key={key}
                      dataKey={key}
                      type="monotone"
                      fill={`url(#${gradientId})`}
                      stroke={colorVar}
                      strokeWidth={2}
                      activeDot={{ r: 4 }}
                      stackId={series.length > 1 ? 'insights' : undefined}
                    />
                  );
                })}
              </AreaChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
