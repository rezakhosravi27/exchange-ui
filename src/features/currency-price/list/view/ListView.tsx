import EditDialog from '../components/EditDialog';
import ListDataTable from '../components/ListDataTable';
import rootViewModel from '../view-models/rootViewModel';

const ListView = () => {
  const { dialogs, selectedItem, sheets, handleSelectedItem } = rootViewModel();

  return (
    <>
      {/*  Data Table */}
      <div className="w-full overflow-x-auto">
        <ListDataTable
          handleSelectedItem={handleSelectedItem}
          setDetailsSheetOpen={sheets.setDetailsSheetOpen}
          setEditDialogOpen={dialogs.setEditDialogOpen}
        />
      </div>

      {/* Dialogs */}
      <EditDialog
        onDialogOpenChange={dialogs.setEditDialogOpen}
        open={dialogs.isEditDialogOpen}
        selectedItem={selectedItem}
      />
    </>
  );
};

export default ListView;
