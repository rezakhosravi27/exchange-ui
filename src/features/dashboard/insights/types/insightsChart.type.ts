import type zod from 'zod';
import type {
  insightsChartPayloadSchema,
  insightsChartPointSchema,
  insightsChartResponseSchema,
  insightsChartSeriesItemSchema,
} from '../schema/insightsChart.schema';

export type InsightsChartPointResponse = zod.infer<
  typeof insightsChartPointSchema
>;

export type InsightsChartPayload = zod.infer<
  typeof insightsChartPayloadSchema
>;

export type InsightsChartResponse = zod.infer<
  typeof insightsChartResponseSchema
>;

export type InsightsChartSeriesItem = zod.infer<
  typeof insightsChartSeriesItemSchema
>;

export interface InsightsChartPoint {
  date: string;
  [metric: string]: number | string;
}

export type InsightsChartModel = {
  points: Array<InsightsChartPoint>;
  series: Array<string>;
};

export type InsightsChartParams = {
  startDate?: string;
  endDate?: string;
};
