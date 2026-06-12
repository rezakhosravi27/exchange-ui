import EditForm from './EditForm';
import type { CurrencyPriceType } from '../types/currencyPrice.type';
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
  selectedItem: CurrencyPriceType | null;
};

function EditDialog({
  open,
  onDialogOpenChange,
  selectedItem,
}: EditDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onDialogOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[650px]">
        <DialogHeader>
          <DialogTitle>Edit currency price</DialogTitle>
          <DialogDescription>
            Make changes here. Click apply when you&apos;re done.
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
}

export default EditDialog;
