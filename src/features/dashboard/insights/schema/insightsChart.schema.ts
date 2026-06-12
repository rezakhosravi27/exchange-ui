import z from 'zod';

export const insightsChartPointSchema = z
  .object({
    date: z.string(),
  })
  .passthrough();

export const insightsChartSeriesItemSchema = z.union([
  z.string(),
  z.object({ name: z.string() }).passthrough(),
]);

export const insightsChartPayloadSchema = z.union([
  z.array(insightsChartPointSchema),
  z
    .object({
      data: z.array(insightsChartPointSchema).optional(),
      points: z.array(insightsChartPointSchema).optional(),
      items: z.array(insightsChartPointSchema).optional(),
      timeline: z.array(insightsChartPointSchema).optional(),
      series: z.array(insightsChartSeriesItemSchema).optional(),
    })
    .passthrough(),
]);

export const insightsChartResponseSchema = z.object({
  data: insightsChartPayloadSchema,
});
