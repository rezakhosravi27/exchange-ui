import type { UseFormReturn } from 'react-hook-form';
import type zod from 'zod';
import type { UIEventHandler } from 'react';
import type { CostumerType } from '@/features/costumers/list/types/costumer.type';
import type { createVippsAccountSchema } from '@/features/vipps-accounts/create/schemas/createVippsAccount.schema';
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
  createForm: UseFormReturn<zod.infer<typeof createVippsAccountSchema>>;
  onSubmit: (values: zod.infer<typeof createVippsAccountSchema>) => void;
  onCancel: () => void;
  loading?: boolean;
  errorMessage?: string;
  customerOptions?: Array<CostumerType>;
  onScrollEndCapture?: UIEventHandler<HTMLDivElement>;
};

const AddVippsAccountDialog = ({
  open,
  handleModalOpen,
  createForm,
  onSubmit,
  onCancel,
  loading,
  errorMessage,
  customerOptions,
  onScrollEndCapture,
}: Props) => {
  return (
    <Dialog open={open} onOpenChange={handleModalOpen}>
      <DialogContent className="sm:max-w-[500px] max-h-[650px]">
        <DialogHeader>
          <DialogTitle>Add Vipps Account</DialogTitle>
        </DialogHeader>
        <CreateForm
          createForm={createForm}
          onSubmit={onSubmit}
          onCancel={onCancel}
          loading={loading}
          errorMessage={errorMessage}
          customerOptions={customerOptions}
          onScrollEndCapture={onScrollEndCapture}
        />
      </DialogContent>
    </Dialog>
  );
};

export default AddVippsAccountDialog;
