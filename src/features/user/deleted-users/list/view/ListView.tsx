import ListDataTable from '../components/ListDataTable';
import RestoreConfirmDialog from '../components/RestoreConfirmDialog';
import rootViewModel from '../view-models/rootViewModel';

const ListView = () => {
  const { dialogs, selectedItem, handleSelectedItem } = rootViewModel();

  return (
    <>
      {/*  Data Table */}
      <div className="w-full overflow-x-auto">
        <ListDataTable
          handleSelectedItem={handleSelectedItem}
          setRestoreConfirmDialogOpen={dialogs.setRestoreConfirmDialogOpen}
        />
      </div>

      {/* Dialogs */}
      <RestoreConfirmDialog
        open={dialogs.isRestoreConfirmDialogOpen}
        onOpenChange={dialogs.setRestoreConfirmDialogOpen}
        id={selectedItem?.id}
      />
    </>
  );
};

export default ListView;
