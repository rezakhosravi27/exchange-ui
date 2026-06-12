import { Loader2Icon } from 'lucide-react';
import editViewModel from '../view-models/editViewModel';
import type { ZelleItemType } from '../types/zelleItem.type';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

type EditFormProps = {
  open: boolean;
  onDialogOpenChange: (open: boolean) => void;
  selectedItem: ZelleItemType | null;
};

const EditForm = ({
  open,
  selectedItem,
  onDialogOpenChange,
}: EditFormProps) => {
  const {
    editForm,
    editMutation,
    onEditSubmit,
    cacheCostumers,
    onScrollEndCapture,
  } = editViewModel({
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
            name="zelle_alis"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Zelle Alias</FormLabel>
                <FormControl>
                  <Input placeholder="Email or phone" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={editForm.control}
            name="alias_type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Alias Type</FormLabel>
                <FormControl>
                  <Input placeholder="Alias Type (email, phone)" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={editForm.control}
            name="customer_id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Customer</FormLabel>
                <Select
                  value={field.value ? field.value.toString() : undefined}
                  onValueChange={(val) => field.onChange(Number(val))}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select customer" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent onScrollEndCapture={onScrollEndCapture}>
                    {cacheCostumers?.map((costumer) => (
                      <SelectItem
                        key={costumer.id}
                        value={costumer.id?.toString()}
                      >
                        {costumer?.first_name} {costumer?.last_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
                  <FormLabel>Zelle account status</FormLabel>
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
