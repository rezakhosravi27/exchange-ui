import { Fragment, useState } from 'react';
import { Loader2Icon } from 'lucide-react';
import createViewModel from '../view-models/createViewModel';
import { formatWithCommas, unformat } from '../utils/formattedNumbers';
import { OLD_ACCOUNTABLE_TYPES } from '../constants/AccountableTypes';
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
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

const ACCOUNT_LABELS: Record<string, string> = {
  BankAccount: 'Bank Account',
  PaypalAccount: 'PayPal Account',
  SwishAccount: 'Swish Account',
  VippsAccount: 'Vipps Account',
  ZelleAccount: 'Zelle Account',
  EtransferAccount: 'E-Transfer Account',
};

const CreateForm = () => {
  const { createForm, onAddSubmit, onInvalid, onReset, createMutation, currencyPrices, totalIRT } =
    createViewModel();

  const [happenedOpen, setHappenedOpen] = useState(false);
  const [clearingOpen, setClearingOpen] = useState(false);
  const [birthOpen, setBirthOpen] = useState(false);

  const accountType = createForm.watch('account_type');

  const renderAccountSpecificFields = () => {
    switch (accountType) {
      case 'BankAccount':
        return (
          <Fragment>
            <FormField
              control={createForm.control}
              name="account_snapshot.bank_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bank Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Bank name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.swift_bic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SWIFT/BIC</FormLabel>
                  <FormControl>
                    <Input placeholder="SWIFT / BIC" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.card_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Card Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Card number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.account_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Account number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.iban"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>IBAN</FormLabel>
                  <FormControl>
                    <Input placeholder="IBAN" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.routing_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Routing Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Routing number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country</FormLabel>
                  <FormControl>
                    <Input placeholder="Country code or name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Fragment>
        );
      case 'PaypalAccount':
        return (
          <Fragment>
            <FormField
              control={createForm.control}
              name="account_snapshot.email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="PayPal email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.account_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Account ID" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.verified"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel>Verified</FormLabel>
                  </div>
                  <FormControl>
                    <Switch checked={!!field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Fragment>
        );
      case 'SwishAccount':
        return (
          <Fragment>
            <FormField
              control={createForm.control}
              name="account_snapshot.phone_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Phone number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.display_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Display Name (optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Display name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Fragment>
        );
      case 'VippsAccount':
        return (
          <Fragment>
            <FormField
              control={createForm.control}
              name="account_snapshot.phone_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Phone number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.country_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Country" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.display_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Display Name (optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Display name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Fragment>
        );
      case 'ZelleAccount':
        return (
          <Fragment>
            <FormField
              control={createForm.control}
              name="account_snapshot.zelle_alis"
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
              control={createForm.control}
              name="account_snapshot.alias_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alias Type</FormLabel>
                  <FormControl>
                    <Input placeholder="Alias type (email, phone)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Fragment>
        );
      case 'EtransferAccount':
        return (
          <Fragment>
            <FormField
              control={createForm.control}
              name="account_snapshot.email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="E-Transfer email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.security_question"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Security Question</FormLabel>
                  <FormControl>
                    <Input placeholder="Security question" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.security_answer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Security Answer</FormLabel>
                  <FormControl>
                    <Input placeholder="Security answer" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.receiving_bank"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Receiving Bank</FormLabel>
                  <FormControl>
                    <Input placeholder="Receiving bank" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.mobile_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mobile Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Mobile number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={createForm.control}
              name="account_snapshot.id_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ID Number</FormLabel>
                  <FormControl>
                    <Input placeholder="ID number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Fragment>
        );
      default:
        return null;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Old Transaction</CardTitle>
        <CardDescription>
          Provide transaction details along with customer and account snapshots.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...createForm}>
          <form
            onSubmit={createForm.handleSubmit(onAddSubmit, onInvalid)}
            className="space-y-8"
          >
            <section className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={createForm.control}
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
                            <SelectValue placeholder="Select direction" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="1">Sell to customer</SelectItem>
                          <SelectItem value="2">Buy from customer</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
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
                            <SelectValue placeholder="Select currency" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {currencyPrices.isLoading && (
                            <SelectItem value="loading" disabled>
                              Loading...
                            </SelectItem>
                          )}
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
                  control={createForm.control}
                  name="happened_at"
                  render={({ field }) => {
                    const datePart =
                      typeof field.value === 'string' && field.value.includes('T')
                        ? field.value.split('T')[0]
                        : typeof field.value === 'string'
                          ? field.value.slice(0, 10)
                          : '';
                    const selectedDate = datePart ? new Date(`${datePart}T00:00:00`) : undefined;
                    return (
                      <FormItem className="md:col-span-1">
                        <FormLabel>Happened At</FormLabel>
                        <FormControl>
                          <Popover open={happenedOpen} onOpenChange={setHappenedOpen}>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className="w-full justify-between">
                                {datePart || 'Select date'}
                                <span className="sr-only">Open calendar</span>
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={(next) => {
                                  if (!next) return;
                                  const y = next.getFullYear();
                                  const m = String(next.getMonth() + 1).padStart(2, '0');
                                  const d = String(next.getDate()).padStart(2, '0');
                                  const dateStr = `${y}-${m}-${d}`;
                                  const current = createForm.getValues('happened_at');
                                  let timePart = '00:00:00';
                                  let offsetPart = '';
                                  if (typeof current === 'string' && current.includes('T')) {
                                    const afterT = current.split('T')[1] || '';
                                    const match = afterT.match(/(\d{2}:\d{2}:\d{2})(.*)$/);
                                    if (match) {
                                      timePart = match[1];
                                      offsetPart = match[2] || '';
                                    }
                                  }
                                  if (!offsetPart) {
                                    const tzOffsetMin = -next.getTimezoneOffset();
                                    const sign = tzOffsetMin >= 0 ? '+' : '-';
                                    const abs = Math.abs(tzOffsetMin);
                                    const hh = String(Math.floor(abs / 60)).padStart(2, '0');
                                    const mm = String(abs % 60).padStart(2, '0');
                                    offsetPart = `${sign}${hh}:${mm}`;
                                  }
                                  field.onChange(`${dateStr}T${timePart}${offsetPart}`);
                                  setHappenedOpen(false);
                                }}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />

                <FormField
                  control={createForm.control}
                  name="clearing_date"
                  render={({ field }) => {
                    const datePart = typeof field.value === 'string' ? field.value.slice(0, 10) : '';
                    const selectedDate = datePart ? new Date(`${datePart}T00:00:00`) : undefined;
                    return (
                      <FormItem className="md:col-span-1">
                        <FormLabel>Clearing Date</FormLabel>
                        <FormControl>
                          <Popover open={clearingOpen} onOpenChange={setClearingOpen}>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className="w-full justify-between">
                                {datePart || 'Select date'}
                                <span className="sr-only">Open calendar</span>
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={(next) => {
                                  if (!next) return;
                                  const y = next.getFullYear();
                                  const m = String(next.getMonth() + 1).padStart(2, '0');
                                  const d = String(next.getDate()).padStart(2, '0');
                                  field.onChange(`${y}-${m}-${d}`);
                                  setClearingOpen(false);
                                }}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />

                <FormField
                  control={createForm.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <Select
                        value={field.value ?? 'active'}
                        onValueChange={(val) => field.onChange(val)}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Notes</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Notes" {...field} />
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
                      <FormLabel>Existing Customer ID (optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Customer ID"
                          value={field.value ?? ''}
                          type="number"
                          onChange={(event) => {
                            const value = event.target.value;
                            field.onChange(value ? Number(value) : undefined);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="account_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Existing Account ID (optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Account ID"
                          value={field.value ?? ''}
                          type="number"
                          onChange={(event) => {
                            const value = event.target.value;
                            field.onChange(value ? Number(value) : undefined);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {totalIRT && (
                <p className="text-sm text-muted-foreground">
                  Total in IRT: <span className="font-semibold">{totalIRT}</span>
                </p>
              )}
            </section>

            <Separator />

            <section className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">Customer Snapshot</h3>
                <p className="text-muted-foreground text-sm">
                  Capture the customer information that will be stored with this transaction.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={createForm.control}
                  name="customer_snapshot.id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Snapshot ID (optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Snapshot ID"
                          value={field.value ?? ''}
                          type="number"
                          onChange={(event) => {
                            const value = event.target.value;
                            field.onChange(value ? Number(value) : undefined);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.customer_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Original Customer ID (optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Original customer ID"
                          value={field.value ?? ''}
                          type="number"
                          onChange={(event) => {
                            const value = event.target.value;
                            field.onChange(value ? Number(value) : undefined);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.full_name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Full name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.first_name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="First name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.last_name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Last name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="Email" type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.mobile"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mobile</FormLabel>
                      <FormControl>
                        <Input placeholder="Mobile" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.mobile_number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mobile Number</FormLabel>
                      <FormControl>
                        <Input placeholder="Mobile number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.id_type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ID Type</FormLabel>
                      <FormControl>
                        <Input placeholder="ID type" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.id_number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ID Number</FormLabel>
                      <FormControl>
                        <Input placeholder="ID number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.address"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Address</FormLabel>
                      <FormControl>
                        <Input placeholder="Address" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.postal_code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Postal Code</FormLabel>
                      <FormControl>
                        <Input placeholder="Postal code" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.country_of_issue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country of Issue</FormLabel>
                      <FormControl>
                        <Input placeholder="Country of issue" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.province_of_issue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Province of Issue</FormLabel>
                      <FormControl>
                        <Input placeholder="Province of issue" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="customer_snapshot.birth_date"
                  render={({ field }) => {
                    const datePart = typeof field.value === 'string' ? field.value.slice(0, 10) : '';
                    const selectedDate = datePart ? new Date(`${datePart}T00:00:00`) : undefined;
                    return (
                      <FormItem>
                        <FormLabel>Birth Date</FormLabel>
                        <FormControl>
                          <Popover open={birthOpen} onOpenChange={setBirthOpen}>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className="w-full justify-between">
                                {datePart || 'Select date'}
                                <span className="sr-only">Open calendar</span>
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={(next) => {
                                  if (!next) return;
                                  const y = next.getFullYear();
                                  const m = String(next.getMonth() + 1).padStart(2, '0');
                                  const d = String(next.getDate()).padStart(2, '0');
                                  field.onChange(`${y}-${m}-${d}`);
                                  setBirthOpen(false);
                                }}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />
              </div>
            </section>

            <Separator />

            <section className="space-y-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">Account Snapshot</h3>
                <p className="text-muted-foreground text-sm">
                  Provide account details for the selected account type.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={createForm.control}
                  name="account_type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Account Type</FormLabel>
                      <Select
                        value={field.value}
                        onValueChange={(val) => field.onChange(val)}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select account type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {OLD_ACCOUNTABLE_TYPES.map((type) => (
                            <SelectItem key={type} value={type}>
                              {ACCOUNT_LABELS[type] ?? type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="account_snapshot.id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Snapshot ID (optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Snapshot ID"
                          value={field.value ?? ''}
                          type="number"
                          onChange={(event) => {
                            const value = event.target.value;
                            field.onChange(value ? Number(value) : undefined);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={createForm.control}
                  name="account_snapshot.account_holder"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Account Holder</FormLabel>
                      <FormControl>
                        <Input placeholder="Account holder" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {renderAccountSpecificFields()}
              </div>
            </section>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={onReset}
                disabled={createMutation.isPending}
              >
                Reset
              </Button>
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending && (
                  <Loader2Icon className="mr-2 size-4 animate-spin" />
                )}
                Create Old Transaction
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default CreateForm;
