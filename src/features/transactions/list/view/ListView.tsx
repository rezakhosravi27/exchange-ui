import { ListFilter } from 'lucide-react';
import ListDataTable from '../components/ListDataTable';
import ExportButton from '../components/ExportButton';
import rootViewModel from '../view-models/rootViewModel';
import FiltersForm from '../components/FiltersForm';
import CreateDialog from '../components/CreateDialog';
import CreateButton from '../components/CreateButton';
import EditDialog from '../components/EditDialog';
import DeleteDialog from '../components/DeleteDialog';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

type ListViewProps = {
  showAddButton?: boolean;
  showFilters?: boolean;
};

const ListView = ({
  showAddButton = true,
  showFilters = true,
}: ListViewProps) => {
  const { filters, pagination, dialogs, selection } = rootViewModel();

  return (
    <div className="space-y-4">
      <Collapsible className="grid grid-cols-1 gap-4">
        <div className="flex justify-between">
          <div>
            <CollapsibleTrigger asChild>
              {showFilters && (
                <Button>
                  <ListFilter />
                  Filters
                  <span className="sr-only">Toggle</span>
                </Button>
              )}
            </CollapsibleTrigger>
          </div>
          <div className="flex gap-2 flex-wrap">
            <ExportButton
              pagination={pagination.pagination}
              filters={filters.filterValues}
            />
            {showAddButton && (
              <CreateButton onClick={() => dialogs.setAddDialogOpen(true)} />
            )}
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
          onSelectEdit={dialogs.openEditDialog}
          onSelectDelete={dialogs.openDeleteDialog}
        />
      </div>

      {/* Dialogs */}
      <CreateDialog
        onDialogOpenChange={dialogs.setAddDialogOpen}
        open={dialogs.isAddDialogOpen}
      />
      <EditDialog
        onDialogOpenChange={dialogs.setEditDialogOpen}
        open={dialogs.isEditDialogOpen}
        selectedItem={selection.selectedTransaction}
      />
      <DeleteDialog
        onDialogOpenChange={dialogs.setDeleteDialogOpen}
        open={dialogs.isDeleteDialogOpen}
        selectedItem={selection.selectedTransaction}
      />
    </div>
  );
};

export default ListView;
