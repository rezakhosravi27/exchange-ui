import { ListFilter } from 'lucide-react';

import ListDataTable from '../components/ListDataTable';
import useListViewModel from '../view-models/useListViewMode';
import AddCostumerDialog from '../components/AddCostumerDialog';
import DeleteConfirmDialog from '../components/DeleteConfirmDialog';
import EditCostumerDialog from '../components/EditCostumerDialog';
import CustomersExportButton from '../../export/components/CustomersExportButton';
import CustomersFiltersForm from '../components/CustomersFiltersForm';
import type { costumerSchema } from '../schemas/costumer.schema';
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
  const {
    table,
    costumersResponse,
    addCostumerForm,
    handleAddCostumerDialogOpen,
    handleEditCostumerDialogOpen,
    isCostumerAddDialogOpen,
    isCostumerEditDialogOpen,
    onCostumerAddSubmit,
    onCostumerEditSubmit,
    costumerMutate,
    costumerEditMutate,
    deleteConfirmDialogOpen,
    costumerDeleteMutate,
    editCostumerForm,
    handleDeleteConfirmDialogOpen,
    onDelete,
    filters,
  } = useListViewModel();

  return (
    <div className="space-y-4">
      <Collapsible className="grid grid-cols-1 gap-4">
        <div className="flex justify-between">
          <CollapsibleTrigger asChild>
            {showFilters ? (
              <Button className="gap-2">
                <ListFilter className="size-4" />
                Filters
                <span className="sr-only">Toggle filters</span>
              </Button>
            ) : (
              <div></div>
            )}
          </CollapsibleTrigger>
          <div className="flex gap-2 flex-wrap">
            <CustomersExportButton
              filters={filters.filterValues}
              className="ml-auto"
            />
            {showAddButton && (
              <Button onClick={() => handleAddCostumerDialogOpen(true)}>
                Add Customer
              </Button>
            )}
          </div>
        </div>
        <CollapsibleContent>
          <CustomersFiltersForm
            applyFilters={filters.applyFilters}
            initialValues={filters.filterValues}
          />
        </CollapsibleContent>
      </Collapsible>

      {/*  Data Table */}
      <div className="w-full overflow-x-auto">
        <ListDataTable<typeof costumerSchema>
          table={table}
          loading={costumersResponse.isLoading}
        />
      </div>

      {/* Dialogs */}
      <AddCostumerDialog
        costumerAddForm={addCostumerForm}
        handleModalOpen={handleAddCostumerDialogOpen}
        open={isCostumerAddDialogOpen}
        onSubmit={onCostumerAddSubmit}
        isSubmitPending={costumerMutate.isPending}
      />

      <EditCostumerDialog
        editCostumerForm={editCostumerForm}
        handleModalOpen={handleEditCostumerDialogOpen}
        open={isCostumerEditDialogOpen}
        onSubmit={onCostumerEditSubmit}
        isSubmitPending={costumerEditMutate.isPending}
      />

      <DeleteConfirmDialog
        open={deleteConfirmDialogOpen}
        onOpenChange={handleDeleteConfirmDialogOpen}
        onDelete={onDelete}
        isDeletePending={costumerDeleteMutate.isPending}
      />
    </div>
  );
};

export default ListView;
