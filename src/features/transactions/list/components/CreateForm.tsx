import { Loader2Icon } from 'lucide-react';
import {
  formatWithCommas,
  unformat,
} from '../../../../shared/utils/formattedNumbers';
import createViewModel from '../view-models/createViewModel';
import { Button } from '@/components/ui/button';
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
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TypographyP } from '@/components/ui/typography';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Switch } from '@/components/ui/switch';

type AddFormProps = {
  open: boolean;
  onDialogOpenChange: (open: boolean) => void;
};

const CreateForm = ({ onDialogOpenChange, open }: AddFormProps) => {
  const {
    onAddSubmit,
    createMutation,
    createForm,
    costumers,
    customer,
    currencyPrices,
    infiniteCostumers,
    totalIRT,
  } = createViewModel({
    onDialogOpenChange,
  });

  return (
    <Form {...createForm} key={open ? 'open' : 'closed'}>
      <form
        onSubmit={createForm.handleSubmit(onAddSubmit)}
        className="w-full flex gap-4 flex-col"
      >
        <div className="w-full grid grid-cols-2 gap-4">
          <FormField
            control={createForm.control}
            name="direction"
            render={({ field }) => {
              return (
                <FormItem>
                  <FormLabel>Direction</FormLabel>
                  <Select
                    value={String(field.value ?? '')}
                    onValueChange={(val) => field.onChange(Number(val))}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Direction" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="1">Buy from customer</SelectItem>
                      <SelectItem value="2">Sell to customer</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              );
            }}
          />

          <FormField
            control={createForm.control}
            name="currency"
            render={({ field }) => {
              return (
                <FormItem>
                  <FormLabel>Currency</FormLabel>
                  <Select
                    value={
                      typeof field.value === 'number' &&
                      !Number.isNaN(field.value)
                        ? String(field.value)
                        : ''
                    }
                    onValueChange={(val) => field.onChange(Number(val))}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Currency" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {currencyPrices.isLoading && 'loading ...'}
                      {currencyPrices.data &&
                        !currencyPrices.isLoading &&
                        currencyPrices.data?.data.map((currency) => (
                          <SelectItem
                            key={currency.id}
                            value={currency.id.toString()}
                          >
                            {currency.currency_name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              );
            }}
          />

          <FormField
            control={createForm.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amount</FormLabel>
                <FormControl>
                  <Input
                    inputMode="decimal"
                    placeholder="Amount"
                    value={formatWithCommas(field.value)}
                    onChange={(e) => {
                      const raw = unformat(e.target.value);
                      field.onChange(raw);
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={createForm.control}
            name="rate_irt"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rate (IRT)</FormLabel>
                <FormControl>
                  <Input
                    inputMode="decimal"
                    placeholder="Rate"
                    value={formatWithCommas(field.value)}
                    onChange={(e) => {
                      const raw = unformat(e.target.value);
                      field.onChange(raw);
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {totalIRT && (
            <div className="text-sm text-muted-foreground">
              Total in IRT: <strong>{totalIRT}</strong>
            </div>
          )}
        </div>

        <FormField
          control={createForm.control}
          name="customer"
          render={({ field }) => {
            return (
              <FormItem>
                <FormLabel>Customers</FormLabel>
                <Select
                  value={String(field.value ?? '')}
                  onValueChange={(val) => field.onChange(Number(val))}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Customer" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {costumers.map((customer) => (
                      <SelectItem
                        key={customer.id}
                        value={customer.id.toString()}
                      >
                        {customer.first_name} {customer.last_name} -{' '}
                        {customer.mobile_number}
                      </SelectItem>
                    ))}
                    {infiniteCostumers.isFetchingNextPage && (
                      <div className=" text-center text-sm text-muted-foreground">
                        در حال بارگذاری...
                      </div>
                    )}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            );
          }}
        />

        <FormField
          control={createForm.control}
          name="account"
          render={({ field }) => {
            return (
              <FormItem>
                <FormLabel>Accounts</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Account" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {customer.isLoading && 'loading ...'}
                    {!customer.data && (
                      <Alert variant="destructive">
                        <AlertTitle>Customer not selected</AlertTitle>
                        <AlertDescription>
                          Please select a customer to view their available
                          accounts.
                        </AlertDescription>
                      </Alert>
                    )}
                    <SelectGroup>
                      {customer.data && !customer.isLoading && (
                        <>
                          <SelectLabel>Bank Accounts</SelectLabel>
                          {customer.data?.data.bank_accounts.length > 0 ? (
                            <>
                              {customer.data?.data.bank_accounts.map((bank) => (
                                <SelectItem
                                  key={bank.id}
                                  value={`BankAccount-${bank && bank.id && bank.id.toString()}`}
                                >
                                  {bank.card_number}
                                </SelectItem>
                              ))}
                            </>
                          ) : (
                            <TypographyP className="px-2 text-sm">
                              No bank accounts
                            </TypographyP>
                          )}
                        </>
                      )}

                      {customer.data && !customer.isLoading && (
                        <>
                          <SelectLabel>Swish Accounts</SelectLabel>
                          {customer.data?.data.swish_accounts.length > 0 ? (
                            <>
                              {customer.data?.data.swish_accounts.map(
                                (swish) => (
                                  <SelectItem
                                    key={swish.id}
                                    value={`SwishAccount-${swish.id.toString()}`}
                                  >
                                    {swish.phone_number}
                                  </SelectItem>
                                ),
                              )}
                            </>
                          ) : (
                            <TypographyP className="px-2 text-sm">
                              No Swish accounts
                            </TypographyP>
                          )}
                        </>
                      )}

                      {customer.data && !customer.isLoading && (
                        <>
                          <SelectLabel>Zelle Accounts</SelectLabel>
                          {customer.data?.data.zelle_accounts.length > 0 ? (
                            <>
                              {customer.data?.data.zelle_accounts.map(
                                (zelle) => (
                                  <SelectItem
                                    key={zelle.id}
                                    value={`ZelleAccount-${zelle.id.toString()}`}
                                  >
                                    {zelle.zelle_alis} - {zelle.alias_type}
                                  </SelectItem>
                                ),
                              )}
                            </>
                          ) : (
                            <TypographyP className="px-2 text-sm">
                              No Zelle accounts
                            </TypographyP>
                          )}
                        </>
                      )}

                      {customer.data && !customer.isLoading && (
                        <>
                          <SelectLabel>Paypal Accounts</SelectLabel>
                          {customer.data?.data.paypal_accounts.length > 0 ? (
                            <>
                              {customer.data?.data.paypal_accounts.map(
                                (paypal) => (
                                  <SelectItem
                                    key={paypal.id}
                                    value={`PaypalAccount-${paypal.id.toString()}`}
                                  >
                                    {paypal.email}
                                  </SelectItem>
                                ),
                              )}
                            </>
                          ) : (
                            <TypographyP className="px-2 text-sm">
                              No Paypal accounts
                            </TypographyP>
                          )}
                        </>
                      )}

                      {customer.data && !customer.isLoading && (
                        <>
                          <SelectLabel>Vipps Accounts</SelectLabel>
                          {customer.data?.data.vipps_accounts.length > 0 ? (
                            <>
                              {customer.data?.data.vipps_accounts.map(
                                (vipps) => (
                                  <SelectItem
                                    key={vipps.id}
                                    value={`VippsAccount-${vipps.id.toString()}`}
                                  >
                                    {vipps.phone_number}
                                  </SelectItem>
                                ),
                              )}
                            </>
                          ) : (
                            <TypographyP className="px-2 text-sm">
                              No Vipps accounts
                            </TypographyP>
                          )}
                        </>
                      )}

                      {customer.data && !customer.isLoading && (
                        <>
                          <SelectLabel>E-Transfer Accounts</SelectLabel>
                          {customer.data?.data.etransfer_accounts.length > 0 ? (
                            <>
                              {customer.data?.data.etransfer_accounts.map(
                                (etransfer) => (
                                  <SelectItem
                                    key={etransfer.id}
                                    value={`EtransferAccount-${etransfer.id.toString()}`}
                                    onSelect={() => alert('click')}
                                  >
                                    {etransfer.email}
                                  </SelectItem>
                                ),
                              )}
                            </>
                          ) : (
                            <TypographyP className="px-2 text-sm">
                              No E-Transfer accounts
                            </TypographyP>
                          )}
                        </>
                      )}
                    </SelectGroup>
                  </SelectContent>
                </Select>

                <FormField
                  control={createForm.control}
                  name="is_urgent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                      <div className="space-y-0.5">
                        <FormLabel>Mark as Urgent?</FormLabel>
                        <FormDescription>
                          Enable this option if the request requires immediate
                          attention.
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
                <FormMessage />
              </FormItem>
            );
          }}
        />

        <div className="w-full grid grid-cols-2 gap-2">
          <FormField
            control={createForm.control}
            name="happened_at"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Happened at</FormLabel>
                <FormControl>
                  <Input placeholder="Happened at" {...field} disabled />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={createForm.control}
            name="clearing_date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Clearing Date</FormLabel>
                <FormControl>
                  <Input placeholder="Clearing Date" {...field} disabled />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" disabled={createMutation.isPending}>
          {createMutation.isPending && <Loader2Icon className="animate-spin" />}
          Create
        </Button>
      </form>
    </Form>
  );
};

export default CreateForm;
