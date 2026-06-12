import CreateForm from './CreateForm';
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

function CreateDialog({ open, onDialogOpenChange }: AddDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onDialogOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[650px]">
        <DialogHeader>
          <DialogTitle>Create Trade Transaction</DialogTitle>
          <DialogDescription>
            Make transaction here. Click create when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <CreateForm open={open} onDialogOpenChange={onDialogOpenChange} />
      </DialogContent>
    </Dialog>
  );
}

export default CreateDialog;
