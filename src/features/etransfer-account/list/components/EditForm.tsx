import { Loader2Icon } from 'lucide-react';
import editViewModel from '../view-models/editViewModel';
import type { EtransferItemType } from '../types/etransferItem.type';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

type EditFormProps = {
  open: boolean;
  onDialogOpenChange: (open: boolean) => void;
  selectedItem: EtransferItemType | null;
};

const EditForm = ({
  open,
  selectedItem,
  onDialogOpenChange,
}: EditFormProps) => {
  const { editForm, editMutation, onEditSubmit } = editViewModel({
    selectedItem,
    onDialogOpenChange,
  });

  return (
    <Form {...editForm} key={open ? 'open' : 'closed'}>
      <form
        onSubmit={editForm.handleSubmit(onEditSubmit)}
        className="w-full flex gap-2 flex-col"
      >
        <div className="w-full grid grid-cols-1 gap-4">
          <FormField
            control={editForm.control}
            name="account_holder"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Account Holder</FormLabel>
                <FormControl>
                  <Input placeholder="Account Holder" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={editForm.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="email@example.com" type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={editForm.control}
            name="is_active"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                <div className="space-y-0.5">
                  <FormLabel>E-transfer account status</FormLabel>
                  <FormDescription>
                    Toggle to activate or deactivate this account.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" disabled={editMutation.isPending}>
          {editMutation.isPending && <Loader2Icon className="animate-spin" />}
          Apply
        </Button>
      </form>
    </Form>
  );
};

export default EditForm;
