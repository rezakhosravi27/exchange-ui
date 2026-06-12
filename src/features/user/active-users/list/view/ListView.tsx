import AddButton from '../components/AddButton';
import AddDialog from '../components/AddDialog';
import DeleteConfirmDialog from '../components/DeleteConfitmDialog';
import DetailsSheet from '../components/DetailsSheet';
import EditDialog from '../components/EditDialog';
import ListDataTable from '../components/ListDataTable';
import rootViewModel from '../view-models/rootViewModel';

const ListView = () => {
  const { dialogs, selectedItem, sheets, handleSelectedItem } = rootViewModel();

  return (
    <>
      <div className="w-full flex justify-end align-middle">
        <AddButton onClick={() => dialogs.setAddDialogOpen(true)} />
      </div>

      {/*  Data Table */}
      <div className="w-full overflow-x-auto">
        <ListDataTable
          handleSelectedItem={handleSelectedItem}
          setDeleteConfirmDialogOpen={dialogs.setDeleteConfirmDialogOpen}
          setDetailsSheetOpen={sheets.setDetailsSheetOpen}
          setEditDialogOpen={dialogs.setEditDialogOpen}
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

      {/* Sheets */}
      <DetailsSheet
        title="User Details"
        open={sheets.isDetailsSheetOpen}
        onOpenChange={sheets.setDetailsSheetOpen}
        id={selectedItem?.id}
      />
    </>
  );
};

export default ListView;
