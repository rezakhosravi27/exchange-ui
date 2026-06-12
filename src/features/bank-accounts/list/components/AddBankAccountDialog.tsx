import type { UseFormReturn } from 'react-hook-form';
import type zod from 'zod';
import type { createBankAccountSchema } from '@/features/bank-accounts/create/schemas/createBankAccount.schema';
import type { CostumerType } from '@/features/costumers/list/types/costumer.type';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import CreateForm from '@/features/bank-accounts/create/components/CreateForm';

type Props = {
  open?: boolean;
  handleModalOpen?: (open: boolean) => void;
  createForm: UseFormReturn<zod.infer<typeof createBankAccountSchema>>;
  onSubmit: (values: zod.infer<typeof createBankAccountSchema>) => void;
  onCancel: () => void;
  loading?: boolean;
  errorMessage?: string;
  customerOptions?: Array<CostumerType>;
};

const AddBankAccountDialog = ({
  open,
  handleModalOpen,
  createForm,
  onSubmit,
  onCancel,
  loading,
  errorMessage,
  customerOptions,
}: Props) => {
  return (
    <Dialog open={open} onOpenChange={handleModalOpen}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Bank Account</DialogTitle>
        </DialogHeader>
        <CreateForm
          createForm={createForm}
          onSubmit={onSubmit}
          onCancel={onCancel}
          loading={loading}
          errorMessage={errorMessage}
          customerOptions={customerOptions}
        />
      </DialogContent>
    </Dialog>
  );
};

export default AddBankAccountDialog;
