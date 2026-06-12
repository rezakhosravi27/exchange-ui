import { Loader2Icon } from 'lucide-react';
import editViewModel from '../view-models/editViewModel';
import type { BankAccountType } from '../types/bankAccount.type';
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
  selectedItem: BankAccountType | null;
};

const EditForm = ({
  open,
  selectedItem,
  onDialogOpenChange,
}: EditFormProps) => {
  const { editForm, editMutation, onSubmit } = editViewModel({
    selectedItem,
    onDialogOpenChange,
  });

  return (
    <Form {...editForm} key={open ? 'open' : 'closed'}>
      <form
        onSubmit={editForm.handleSubmit(onSubmit)}
        className="w-full flex justify-center"
      >
        <div className="w-full flex flex-col gap-4">
          <FormItem className="flex flex-col gap-4">
            <FormField
              control={editForm.control}
              name="account_holder"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Holder</FormLabel>
                  <FormControl>
                    <Input placeholder="Account holder" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={editForm.control}
              name="bank_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bank Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Chase Bank" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={editForm.control}
              name="country_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. United States" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={editForm.control}
              name="iban"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>IBAN</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. US64SVBKUS6S3300958885"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={editForm.control}
              name="transit_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Transit Number</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 12345" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={editForm.control}
              name="institution_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Institution Number</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 678" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={editForm.control}
              name="account_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Number</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 001234567890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={editForm.control}
              name="account_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Type</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. CHECKING" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={editForm.control}
              name="bank_identifier_code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bank Identifier Code</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. CHASUS33" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={editForm.control}
              name="aba_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ABA Number</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 021000021" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={editForm.control}
              name="cc_code_usd"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>CC Code USD</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. USD001" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={editForm.control}
              name="card_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Card Number</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 4111111111111115" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </FormItem>

          <Button type="submit" disabled={editMutation.isPending}>
            {editMutation.isPending && <Loader2Icon className="animate-spin" />}
            Apply
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default EditForm;
