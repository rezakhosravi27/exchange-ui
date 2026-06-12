import { Loader2Icon } from 'lucide-react';
import editViewModel from '../view-models/editViewModel';
import type { CurrencyPriceType } from '../types/currencyPrice.type';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

type EditFormProps = {
  open: boolean;
  onDialogOpenChange: (open: boolean) => void;
  selectedItem: CurrencyPriceType | null;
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
            name="buy_price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Buy Price</FormLabel>
                <FormControl>
                  <Input placeholder="Buy Price" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={editForm.control}
            name="sell_price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Sell Price</FormLabel>
                <FormControl>
                  <Input placeholder="Sell Price" {...field} />
                </FormControl>
                <FormMessage />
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
