import { useState } from 'react';
import { CustomersChart } from '../components/CustomersChart';
import { SectionCards } from '../components/SectionCards';
import { TradeTransactionsChart } from '../components/TradeTransactionsChart';
import CurrencyPricesListDataTable from '../components/CurrencyPricesListDataTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const InsightsView = () => {
  const [activeChart, setActiveChart] = useState<
    'customers' | 'trade-transactions'
  >('customers');

  return (
    <div className="flex flex-col gap-4 w-full overflow-x-hidden">
      <SectionCards />
      <Tabs
        value={activeChart}
        onValueChange={(value) => setActiveChart(value as typeof activeChart)}
        className="space-y-4"
      >
        <TabsList className="w-full gap-2 sm:w-auto sm:gap-0 sm:inline-flex">
          <TabsTrigger value="customers" className="flex-1 sm:flex-none">
            Customers
          </TabsTrigger>
          <TabsTrigger
            value="trade-transactions"
            className="flex-1 sm:flex-none"
          >
            Trade Transactions
          </TabsTrigger>
        </TabsList>
        <TabsContent value="customers" className="w-full">
          <CustomersChart />
        </TabsContent>
        <TabsContent value="trade-transactions" className="w-full">
          <TradeTransactionsChart />
        </TabsContent>
      </Tabs>
      <CurrencyPricesListDataTable />
    </div>
  );
};

export default InsightsView;
