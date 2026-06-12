export type IndicatorRawItem = Record<string, unknown>;

export type DashboardIndicator = {
  id: string;
  title: string;
  value: string;
  changeLabel?: string;
  trend?: 'up' | 'down';
  description?: string;
};

export type InsightsIndicatorsModel = {
  items: Array<DashboardIndicator>;
};

export type IndicatorsResponse = {
  message?: string;
  data?: Array<IndicatorRawItem> | Record<string, unknown> | null;
};

