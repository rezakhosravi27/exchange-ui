import { ListFilter } from 'lucide-react';
import ListDataTable from '../components/ListDataTable';
import useListViewModel from '../view-models/useListViewModel';
import FiltersForm from '../components/FiltersForm';
import AddVippsAccountDialog from '../components/AddVippsAccountDialog';
import EditVippsAccountDialog from '../components/EditVippsAccountDialog';
import DeleteConfirmDialog from '../components/DeleteConfirmDialog';
import type { vippsAccountSchema } from '../schema/vippsAccount.schema';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';

const ListView = () => {
  const {
    table,
    vippsAccountsResponse,
    applyFilters,
    isAddDialogOpen,
    handleAddDialogOpen,
    createForm,
    onCreateSubmit,
    onCreateCancel,
    createMutation,
    customerOptions,
    isEditDialogOpen,
    handleEditDialogOpen,
    editForm,
    onEditSubmit,
    deleteConfirmDialogOpen,
    handleDeleteConfirmDialogOpen,
    onDelete,
    deleteMutation,
    editMutation,
    onScrollEndCapture,
  } = useListViewModel();

  return (
    <div className="space-y-4">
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
            <Button onClick={() => handleAddDialogOpen(true)}>
              Add Vipps Account
            </Button>
          </div>
        </div>
        <CollapsibleContent>
          <FiltersForm applyFilters={applyFilters} />
        </CollapsibleContent>
      </Collapsible>

      <div className="w-full overflow-x-auto">
        <ListDataTable<typeof vippsAccountSchema>
          table={table}
          loading={vippsAccountsResponse.isLoading}
        />
      </div>

      <AddVippsAccountDialog
        open={isAddDialogOpen}
        handleModalOpen={handleAddDialogOpen}
        createForm={createForm}
        onSubmit={onCreateSubmit}
        onCancel={onCreateCancel}
        loading={createMutation.isPending}
        errorMessage={(createMutation.error as any)?.message}
        customerOptions={customerOptions}
        onScrollEndCapture={onScrollEndCapture}
      />

      <EditVippsAccountDialog
        open={isEditDialogOpen}
        handleModalOpen={handleEditDialogOpen}
        editForm={editForm}
        onSubmit={onEditSubmit}
        onCancel={() => handleEditDialogOpen(false)}
        loading={editMutation.isPending}
        errorMessage={(editMutation.error as any)?.message}
        customerOptions={customerOptions}
      />

      <DeleteConfirmDialog
        open={deleteConfirmDialogOpen}
        onOpenChange={handleDeleteConfirmDialogOpen}
        onDelete={onDelete}
        isDeletePending={deleteMutation.isPending}
      />
    </div>
  );
};

export default ListView;
