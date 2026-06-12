import CustomersReport from './CustomersReport';
import TransactionsReport from './TransactionsReport';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ReportTabs = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      <Tabs defaultValue="transactions">
        <TabsList className="mb-1">
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
        </TabsList>
        <TabsContent value="transactions">
          <TransactionsReport />
        </TabsContent>
        <TabsContent value="customers">
          <CustomersReport />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ReportTabs;
