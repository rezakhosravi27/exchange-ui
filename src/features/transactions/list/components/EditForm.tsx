import { Loader2Icon } from 'lucide-react';
import editViewModel from '../view-models/editViewModel';
import type { TradeTransactionItem } from '../types/tradeTransactionItem.type';
import { formatWithCommas, unformat } from '@/shared/utils/formattedNumbers';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { TypographyP } from '@/components/ui/typography';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type EditFormProps = {
  open: boolean;
  onDialogOpenChange: (open: boolean) => void;
  selectedItem: TradeTransactionItem | null;
};

const EditForm = ({ open, onDialogOpenChange, selectedItem }: EditFormProps) => {
  const { editForm, editMutation, onSubmit, currencyPrices, totalIRT, customer } =
    editViewModel({
      selectedItem,
      onDialogOpenChange,
    });

  return (
    <Form {...editForm} key={open ? 'open' : 'closed'}>
      <form onSubmit={editForm.handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={editForm.control}
            name="direction"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Direction</FormLabel>
                <Select
                  value={String(field.value ?? '')}
                  onValueChange={(val) => field.onChange(Number(val))}
                >
                  <FormControl>
                    <SelectTrigger>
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
            )}
          />

          <FormField
            control={editForm.control}
            name="currency"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Currency</FormLabel>
                <Select
                  value={
                    typeof field.value === 'number' && !Number.isNaN(field.value)
                      ? String(field.value)
                      : ''
                  }
                  onValueChange={(val) => field.onChange(Number(val))}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Currency" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {currencyPrices.isLoading && 'loading ...'}
                    {currencyPrices.data?.data.map((currency) => (
                      <SelectItem key={currency.id} value={currency.id.toString()}>
                        {currency.currency_name}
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
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amount</FormLabel>
                <FormControl>
                  <Input
                    inputMode="decimal"
                    value={formatWithCommas(field.value)}
                    onChange={(event) => {
                      const raw = unformat(event.target.value);
                      field.onChange(raw);
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={editForm.control}
            name="rate_irt"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rate (IRT)</FormLabel>
                <FormControl>
                  <Input
                    inputMode="decimal"
                    value={formatWithCommas(field.value)}
                    onChange={(event) => {
                      const raw = unformat(event.target.value);
                      field.onChange(raw);
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {totalIRT && (
          <div className="text-sm text-muted-foreground">
            Total in IRT: <strong>{totalIRT}</strong>
          </div>
        )}

        <FormField
          control={editForm.control}
          name="customer"
          render={({ field }) => {
            return (
              <FormItem>
                <FormLabel>Customer ID</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    inputMode="numeric"
                    placeholder="Enter customer ID"
                    value={field.value ?? ''}
                    onChange={(event) => {
                      const rawValue = event.target.value;
                      const parsedValue = Number(rawValue);
                      field.onChange(
                        rawValue === '' || Number.isNaN(parsedValue)
                          ? undefined
                          : parsedValue,
                      );
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            );
          }}
        />

        <FormField
          control={editForm.control}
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
                          Enter a customer ID to view their available accounts.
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
                                  BankAccount #{bank.id} · {bank.card_number}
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
                              {customer.data?.data.swish_accounts.map((swish) => (
                                <SelectItem
                                  key={swish.id}
                                  value={`SwishAccount-${swish.id.toString()}`}
                                >
                                  Swish #{swish.id} · {swish.phone_number}
                                </SelectItem>
                              ))}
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
                              {customer.data?.data.zelle_accounts.map((zelle) => (
                                <SelectItem
                                  key={zelle.id}
                                  value={`ZelleAccount-${zelle.id.toString()}`}
                                >
                                  Zelle #{zelle.id} · {zelle.zelle_alis} - {zelle.alias_type}
                                </SelectItem>
                              ))}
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
                              {customer.data?.data.paypal_accounts.map((paypal) => (
                                <SelectItem
                                  key={paypal.id}
                                  value={`PaypalAccount-${paypal.id.toString()}`}
                                >
                                  Paypal #{paypal.id} · {paypal.email}
                                </SelectItem>
                              ))}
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
                              {customer.data?.data.vipps_accounts.map((vipps) => (
                                <SelectItem
                                  key={vipps.id}
                                  value={`VippsAccount-${vipps.id.toString()}`}
                                >
                                  Vipps #{vipps.id} · {vipps.phone_number}
                                </SelectItem>
                              ))}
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
                              {customer.data?.data.etransfer_accounts.map((etransfer) => (
                                <SelectItem
                                  key={etransfer.id}
                                  value={`EtransferAccount-${etransfer.id.toString()}`}
                                >
                                  E-Transfer #{etransfer.id} · {etransfer.email}
                                </SelectItem>
                              ))}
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
                <FormMessage />
              </FormItem>
            );
          }}
        />

        <div className="grid grid-cols-2 gap-2">
          <FormField
            control={editForm.control}
            name="happened_at"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Happened at</FormLabel>
                <FormControl>
                  <Input disabled {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={editForm.control}
            name="clearing_date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Clearing Date</FormLabel>
                <FormControl>
                  <Input disabled {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={editForm.control}
          name="is_urgent"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
              <div className="space-y-0.5">
                <FormLabel>Mark as Urgent?</FormLabel>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />

        <Button type="submit" disabled={editMutation.isPending}>
          {editMutation.isPending && <Loader2Icon className="animate-spin" />}
          Apply
        </Button>
      </form>
    </Form>
  );
};

export default EditForm;
