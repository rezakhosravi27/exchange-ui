import type { UseFormReturn } from 'react-hook-form';
import type zod from 'zod';
import type { CostumerType } from '@/features/costumers/list/types/costumer.type';
import type { createBankAccountSchema } from '../schemas/createBankAccount.schema';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Form,
  FormControl,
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

type Props = {
  createForm: UseFormReturn<zod.infer<typeof createBankAccountSchema>>;
  onSubmit: (values: zod.infer<typeof createBankAccountSchema>) => void;
  onCancel: () => void;
  loading?: boolean;
  errorMessage?: string;
  customerOptions?: Array<CostumerType>;
};

const CreateForm = ({
  createForm,
  onSubmit,
  onCancel,
  loading,
  errorMessage,
  customerOptions,
}: Props) => {
  return (
    <Form {...createForm}>
      <form
        onSubmit={createForm.handleSubmit(onSubmit)}
        className="w-full flex justify-center"
      >
        <div className="w-full flex flex-col gap-4">
          {errorMessage && (
            <Alert variant="destructive">
              <AlertTitle>Submission failed</AlertTitle>
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}
          <FormItem className="flex flex-col gap-4">
            <FormField
              control={createForm.control}
              name="customer_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Customer</FormLabel>
                  <FormControl>
                    {customerOptions && customerOptions.length > 0 ? (
                      <Select
                        value={field.value ? String(field.value) : undefined}
                        onValueChange={(val) => field.onChange(Number(val))}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select a customer" />
                        </SelectTrigger>
                        <SelectContent>
                          {customerOptions.map((opt) => (
                            <SelectItem key={opt.id} value={opt.id.toString()}>
                              {opt.first_name} {opt.last_name} (
                              {opt.mobile_number})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input
                        type="number"
                        placeholder="Customer ID"
                        {...field}
                      />
                    )}
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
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
              control={createForm.control}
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
              control={createForm.control}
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
              control={createForm.control}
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
              control={createForm.control}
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
              control={createForm.control}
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
              control={createForm.control}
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
              control={createForm.control}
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
              control={createForm.control}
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
              control={createForm.control}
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
              control={createForm.control}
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
              control={createForm.control}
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

          <div className="flex gap-2 ">
            <Button variant="destructive" type="button" onClick={onCancel}>
              cancel
            </Button>
            <Button type="submit" disabled={loading}>
              submit
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default CreateForm;
