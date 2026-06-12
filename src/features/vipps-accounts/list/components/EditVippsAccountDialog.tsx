import type { UseFormReturn } from 'react-hook-form';
import type zod from 'zod';
import type { createVippsAccountSchema } from '@/features/vipps-accounts/create/schemas/createVippsAccount.schema';
import type { CostumerType } from '@/features/costumers/list/types/costumer.type';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import CreateForm from '@/features/vipps-accounts/create/components/CreateForm';

type Props = {
  open?: boolean;
  handleModalOpen?: (open: boolean) => void;
  editForm: UseFormReturn<zod.infer<typeof createVippsAccountSchema>>;
  onSubmit: (values: zod.infer<typeof createVippsAccountSchema>) => void;
  onCancel: () => void;
  loading?: boolean;
  errorMessage?: string;
  customerOptions?: Array<CostumerType>;
};

const EditVippsAccountDialog = ({
  open,
  handleModalOpen,
  editForm,
  onSubmit,
  onCancel,
  loading,
  errorMessage,
  customerOptions,
}: Props) => {
  return (
    <Dialog open={open} onOpenChange={handleModalOpen}>
      <DialogContent className="sm:max-w-[500px] max-h-[650px]">
        <DialogHeader>
          <DialogTitle>Edit Vipps Account</DialogTitle>
        </DialogHeader>
        <CreateForm
          createForm={editForm}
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

export default EditVippsAccountDialog;
