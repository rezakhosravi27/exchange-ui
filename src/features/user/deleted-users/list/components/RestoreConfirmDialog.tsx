import { Loader2Icon } from 'lucide-react';
import restoreUserViewModel from '../view-models/restoreUserViewModel';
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

type RestoreConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  id: number | undefined;
};

const RestoreConfirmDialog = ({
  open,
  onOpenChange,
  id,
}: RestoreConfirmDialogProps) => {
  const { restoreUserMutation, onRestore } = restoreUserViewModel({
    id,
  });

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action will restore the selected user account and reactivate
            their access to the system. The user will regain their previous
            permissions and access levels.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            className="bg-destructive hover:bg-destructive"
            onClick={onRestore}
            disabled={restoreUserMutation.isPending}
          >
            {restoreUserMutation.isPending && (
              <Loader2Icon className="animate-spin" />
            )}
            Restore
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default RestoreConfirmDialog;
