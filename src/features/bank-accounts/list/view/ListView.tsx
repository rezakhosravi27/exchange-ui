import { ListFilter } from 'lucide-react';
import ListDataTable from '../components/ListDataTable';
import useListViewModel from '../view-models/useListViewModel';
import FiltersForm from '../components/FiltersForm';
import AddBankAccountDialog from '../components/AddBankAccountDialog';
import EditDialog from '../components/EditDialog';
import DeleteConfirmDialog from '../components/DeleteConfirmDialog';
import type { bankAccountSchema } from '../schema/bankAccount.schema';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';

const ListView = () => {
  const {
    table,
    bankAccountsResponse,
    applyFilters,
    isAddDialogOpen,
    handleAddDialogOpen,
    createForm,
    onCreateSubmit,
    onCreateCancel,
    createMutation,
    customerOptions,
    dialogs,
    selectedItem,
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
              Add Bank Account
            </Button>
          </div>
        </div>
        <CollapsibleContent>
          <FiltersForm applyFilters={applyFilters} />
        </CollapsibleContent>
      </Collapsible>

      <div className="w-full overflow-x-auto">
        <ListDataTable<typeof bankAccountSchema>
          table={table}
          loading={bankAccountsResponse.isLoading}
        />
      </div>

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

      <AddBankAccountDialog
        open={isAddDialogOpen}
        handleModalOpen={handleAddDialogOpen}
        createForm={createForm}
        onSubmit={onCreateSubmit}
        onCancel={onCreateCancel}
        loading={createMutation.isPending}
        errorMessage={(createMutation.error as any)?.message}
        customerOptions={customerOptions}
      />
    </div>
  );
};

export default ListView;
