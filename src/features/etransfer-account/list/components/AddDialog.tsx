import AddForm from './AddForm';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type AddDialogProps = {
  open: boolean;
  onDialogOpenChange: (open: boolean) => void;
};

function AddDialog({ open, onDialogOpenChange }: AddDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onDialogOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[650px]">
        <DialogHeader>
          <DialogTitle>Add E-transfer Account</DialogTitle>
          <DialogDescription>
            Create a new E-transfer account here. Click create when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <AddForm open={open} onDialogOpenChange={onDialogOpenChange} />
      </DialogContent>
    </Dialog>
  );
}

export default AddDialog;
