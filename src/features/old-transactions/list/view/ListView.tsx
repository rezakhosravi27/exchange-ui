import { ListFilter } from 'lucide-react';
import CreateForm from '../components/CreateForm';
import ListDataTable from '../components/ListDataTable';
import FiltersForm from '../components/FiltersForm';
import rootViewModel from '../view-models/rootViewModel';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

const ListView = () => {
  const { filters, pagination } = rootViewModel();

  return (
    <div className="space-y-6">
      <CreateForm />

      <Collapsible className="grid grid-cols-1 gap-4">
        <div className="flex justify-between">
          <div>
            <CollapsibleTrigger asChild>
              <Button>
                <ListFilter />
                Filters
                <span className="sr-only">Toggle</span>
              </Button>
            </CollapsibleTrigger>
          </div>
        </div>
        <CollapsibleContent>
          <FiltersForm applyFilters={filters.applyFilters} />
        </CollapsibleContent>
      </Collapsible>

      <div className="w-full overflow-x-auto">
        <ListDataTable
          filters={filters.filterValues}
          pagination={pagination.pagination}
          setPagination={pagination.setPagination}
        />
      </div>
    </div>
  );
};

export default ListView;
