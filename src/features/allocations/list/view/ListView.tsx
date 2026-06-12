import { ListFilter } from 'lucide-react';
import FiltersForm from '../components/FiltersForm';
import DetailsSheet from '../components/DetailsSheet';
import ListDataTable from '../components/ListDataTable';
import useListViewModel from '../view-models/useListViewModel';
import type { tradeAllocationItemSchema } from '../schema/tradeAllocationItem.schema';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';

const ListView = () => {
  const {
    table,
    tradeAllocationsResponse,
    applyFilters,
    isDetailsSheetOpen,
    setIsDetailsSheetOpen,
    selectedItem,
  } = useListViewModel();

  return (
    <>
      <div className="space-y-4">
        <Collapsible className="grid grid-cols-1 gap-4">
          <div className="flex justify-between">
            <div>
              <CollapsibleTrigger asChild>
                <Button>
                  <ListFilter />
                  Filters
                  <span className="sr-only">Toggle filters</span>
                </Button>
              </CollapsibleTrigger>
            </div>
          </div>
          <CollapsibleContent>
            <FiltersForm applyFilters={applyFilters} />
          </CollapsibleContent>
        </Collapsible>

        <div className="w-full overflow-x-auto">
          <ListDataTable<typeof tradeAllocationItemSchema>
            table={table}
            loading={tradeAllocationsResponse.isLoading}
          />
        </div>
      </div>

      {/* Sheets */}
      <DetailsSheet
        title="Details"
        open={isDetailsSheetOpen}
        onOpenChange={setIsDetailsSheetOpen}
        selectedItem={selectedItem}
      />
    </>
  );
};

export default ListView;
