import EditForm from './EditForm';
import type { BankAccountType } from '../types/bankAccount.type';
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
  selectedItem: BankAccountType | null;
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
          <DialogTitle>Edit bank account</DialogTitle>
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
