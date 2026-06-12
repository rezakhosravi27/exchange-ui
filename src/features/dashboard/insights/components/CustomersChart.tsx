import { useCustomersInsightsChart } from '../services/getCustomersInsightsChart';
import { InsightsChartCard } from './InsightsChartCard';

const CUSTOMERS_COLOR_PALETTE = [
  '#32cdd1',
  '#32cdd1',
  '#32cdd1',
  '#32cdd1',
  '#32cdd1',
];

export const CustomersChart = () => {
  return (
    <InsightsChartCard
      title="Customers Insight"
      useChart={useCustomersInsightsChart}
      colorPalette={CUSTOMERS_COLOR_PALETTE}
      chooseRangeMessage="Choose start and end dates to load the customers chart."
      emptyDataMessage="No customer data returned for the selected range."
      rangePlaceholder="Select a date range to load customer insights"
    />
  );
};

export default CustomersChart;
