import { ListFilter } from 'lucide-react';
import AddButton from '../components/AddButton';
import AddDialog from '../components/AddDialog';
import DeleteConfirmDialog from '../components/DeleteConfitmDialog';
import EditDialog from '../components/EditDialog';
import ListDataTable from '../components/ListDataTable';
import DetailsSheet from '../components/DetailsSheet';
import rootViewModel from '../view-models/rootViewModel';
import FiltersForm from '../components/FiltersForm';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

const ListView = () => {
  const { dialogs, selectedItem, sheets, handleSelectedItem, filters } =
    rootViewModel();

  return (
    <>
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
          <div className="flex gap-2 flex-wrap">
            <AddButton onClick={() => dialogs.setAddDialogOpen(true)} />
          </div>
        </div>
        <CollapsibleContent>
          <FiltersForm applyFilters={filters.applyFilters} />
        </CollapsibleContent>
      </Collapsible>

      {/*  Data Table */}
      <div className="w-full overflow-x-auto">
        <ListDataTable
          handleSelectedItem={handleSelectedItem}
          setDeleteConfirmDialogOpen={dialogs.setDeleteConfirmDialogOpen}
          setDetailsSheetOpen={sheets.setDetailsSheetOpen}
          setEditDialogOpen={dialogs.setEditDialogOpen}
          filters={filters.filterValues}
        />
      </div>

      {/* Dialogs */}
      <AddDialog
        onDialogOpenChange={dialogs.setAddDialogOpen}
        open={dialogs.isAddDialogOpen}
      />

      <EditDialog
        onDialogOpenChange={dialogs.setEditDialogOpen}
        open={dialogs.isEditDialogOpen}
        selectedItem={selectedItem}
      />

      <DeleteConfirmDialog
        open={dialogs.isDeleteConfirmDialogOpen}
        onOpenChange={dialogs.setDeleteConfirmDialogOpen}
        id={selectedItem?.id}
      />

      <DetailsSheet
        open={sheets.isDetailsSheetOpen}
        onOpenChange={sheets.setDetailsSheetOpen}
        selectedItem={selectedItem}
      />
    </>
  );
};

export default ListView;
