import type {
  InsightsChartModel,
  InsightsChartPoint,
  InsightsChartPayload,
  InsightsChartPointResponse,
  InsightsChartResponse,
  InsightsChartSeriesItem,
} from '../types/insightsChart.type';

const toNumber = (value: unknown): number | undefined => {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }

  return undefined;
};

const normalizeChartPoints = (
  data: Array<InsightsChartPointResponse>,
): Array<InsightsChartPoint> => {
  return data
    .map(({ date, ...rest }) => {
      const numericEntries = Object.entries(rest).reduce<Record<string, number>>(
        (acc, [key, rawValue]) => {
          const numericValue = toNumber(rawValue);

          if (numericValue !== undefined) {
            acc[key] = numericValue;
          }

          return acc;
        },
        {},
      );

      const point: InsightsChartPoint = {
        date,
        ...numericEntries,
      };

      return point;
    })
    .filter((item) => Object.keys(item).length > 1);
};

const extractSeries = (points: Array<InsightsChartPoint>): Array<string> => {
  const series = new Set<string>();

  points.forEach((point) => {
    Object.keys(point).forEach((key) => {
      if (key !== 'date') {
        series.add(key);
      }
    });
  });

  return Array.from(series);
};

const normalizeSeriesItems = (
  series?: Array<InsightsChartSeriesItem>,
): Array<string> | undefined => {
  if (!series?.length) {
    return undefined;
  }

  const normalized = series
    .map((item) => {
      if (typeof item === 'string') {
        return item;
      }

      if (item && typeof item === 'object' && 'name' in item) {
        const value = item.name;
        return typeof value === 'string' && value.trim() ? value : undefined;
      }

      return undefined;
    })
    .filter((value): value is string => Boolean(value));

  return normalized.length ? normalized : undefined;
};

const resolvePayloadPoints = (
  payload: InsightsChartPayload,
): {
  rawPoints: Array<InsightsChartPointResponse>;
  providedSeries?: Array<string>;
} => {
  if (Array.isArray(payload)) {
    return { rawPoints: payload };
  }

  const candidates =
    payload.points || payload.data || payload.items || payload.timeline;

  if (Array.isArray(candidates)) {
    return {
      rawPoints: candidates,
      providedSeries: normalizeSeriesItems(payload.series),
    };
  }

  const rawPoints = Object.entries(payload)
    .filter(([key]) =>
      !['series', 'points', 'data', 'items', 'timeline'].includes(key),
    )
    .map(([date, value]) => {
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        return { date, ...(value as Record<string, unknown>) };
      }

      return { date, value } as InsightsChartPointResponse;
    });

  return {
    rawPoints,
    providedSeries: normalizeSeriesItems(payload.series),
  };
};

export const mapInsightsResponseToModel = (
  response: InsightsChartResponse,
): InsightsChartModel => {
  const { rawPoints, providedSeries } = resolvePayloadPoints(response.data);
  const points = normalizeChartPoints(rawPoints);
  const series = providedSeries?.length
    ? providedSeries
    : extractSeries(points);

  return {
    points,
    series,
  };
};
