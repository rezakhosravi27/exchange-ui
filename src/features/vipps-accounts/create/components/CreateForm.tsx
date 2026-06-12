import type { createVippsAccountSchema } from '../schemas/createVippsAccount.schema';
import type { UseFormReturn } from 'react-hook-form';
import type { UIEventHandler } from 'react';
import type { CostumerType } from '@/features/costumers/list/types/costumer.type';
import type zod from 'zod';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

type Props = {
  createForm: UseFormReturn<zod.infer<typeof createVippsAccountSchema>>;
  onSubmit: (values: zod.infer<typeof createVippsAccountSchema>) => void;
  onCancel: () => void;
  loading?: boolean;
  errorMessage?: string;
  customerOptions?: Array<CostumerType>;
  onScrollEndCapture?: UIEventHandler<HTMLDivElement>;
};

const CreateForm = ({
  createForm,
  onSubmit,
  onCancel,
  loading,
  errorMessage,
  customerOptions,
  onScrollEndCapture,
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
              name="phone_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 4791234567" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
                        <SelectContent onScrollEndCapture={onScrollEndCapture}>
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
              name="country_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Norway" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={createForm.control}
              name="is_active"
              render={({ field }) => (
                <FormItem className="flex items-center gap-2">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <FormLabel>Active</FormLabel>
                </FormItem>
              )}
            />
          </FormItem>

          <div className="flex gap-2 ">
            <Button variant="destructive" type="button" onClick={onCancel}>
              cancel{' '}
            </Button>
            <Button type="submit" disabled={loading}>
              submit{' '}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default CreateForm;
