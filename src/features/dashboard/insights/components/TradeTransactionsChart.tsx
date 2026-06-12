import { useTradeTransactionsInsightsChart } from '../services/getTradeTransactionsInsightsChart';
import { InsightsChartCard } from './InsightsChartCard';

export const TradeTransactionsChart = () => {
  return (
    <InsightsChartCard
      title="Trade Transactions Insight"
      useChart={useTradeTransactionsInsightsChart}
      chooseRangeMessage="Choose start and end dates to load the trade transactions chart."
      emptyDataMessage="No trade transaction data returned for the selected range."
      rangePlaceholder="Select a date range to load trade transaction insights"
    />
  );
};

export default TradeTransactionsChart;
