import EditForm from './EditForm';
import type { TradeTransactionItem } from '../types/tradeTransactionItem.type';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type EditDialogProps = {
  open: boolean;
  onDialogOpenChange: (open: boolean) => void;
  selectedItem: TradeTransactionItem | null;
};

const EditDialog = ({ open, onDialogOpenChange, selectedItem }: EditDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onDialogOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[650px]">
        <DialogHeader>
          <DialogTitle>Edit Trade Transaction</DialogTitle>
          <DialogDescription>
            Update the transaction details and click apply to save your changes.
          </DialogDescription>
        </DialogHeader>
        <EditForm
          open={open}
          onDialogOpenChange={onDialogOpenChange}
          selectedItem={selectedItem}
        />
      </DialogContent>
    </Dialog>
  );
};

export default EditDialog;
