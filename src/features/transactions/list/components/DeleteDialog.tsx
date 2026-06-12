import { Loader2Icon } from 'lucide-react';
import deleteViewModel from '../view-models/deleteViewModel';
import type { TradeTransactionItem } from '../types/tradeTransactionItem.type';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

type DeleteDialogProps = {
  open: boolean;
  onDialogOpenChange: (open: boolean) => void;
  selectedItem: TradeTransactionItem | null;
};

const DeleteDialog = ({ open, onDialogOpenChange, selectedItem }: DeleteDialogProps) => {
  const { deleteMutation, onDelete } = deleteViewModel({
    id: selectedItem?.id,
    onDialogOpenChange,
  });

  return (
    <AlertDialog open={open} onOpenChange={onDialogOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete transaction</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. The transaction
            {selectedItem?.display_number ? ` ${selectedItem.display_number}` : ''} will
            be permanently removed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            className="bg-destructive hover:bg-destructive"
            onClick={onDelete}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending && <Loader2Icon className="animate-spin" />}
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteDialog;
