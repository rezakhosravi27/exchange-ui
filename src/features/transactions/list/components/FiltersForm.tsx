import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarIcon,
  Check,
  ChevronsUpDown,
  Loader2,
  SearchIcon,
} from 'lucide-react';
import { format } from 'date-fns';
import filtersViewModel from '../view-models/filtersViewModel';
import type { FiltersFormType } from '../types/filtersForm.type';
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
import { Card } from '@/components/ui/card';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/shared/utils/classnames';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { useGetCostumers } from '@/features/costumers/list/services/getCostumers';
import { useDebounce } from '@/hooks/use-debounce';

type SearchAndFiltersProps = {
  applyFilters: (filters: FiltersFormType) => void;
};

const FiltersForm = ({ applyFilters }: SearchAndFiltersProps) => {
  const { filtersForm, onFilterSubmit, onReset } = filtersViewModel({
    applyFilters,
  });
  const [customerIdNumberOpen, setCustomerIdNumberOpen] = useState(false);
  const [customerSearchTerm, setCustomerSearchTerm] = useState('');
  const debouncedCustomerSearch = useDebounce(customerSearchTerm, 400);
  const customerLabelCacheRef = useRef(new Map<string, string>());
  const customerPagination = useMemo(
    () => ({
      pageIndex: 0,
      pageSize: 20,
    }),
    [],
  );
  const normalizedCustomerSearch = debouncedCustomerSearch.trim();
  const customersQuery = useGetCostumers({
    pagination: customerPagination,
    filters: normalizedCustomerSearch
      ? {
          id_number: normalizedCustomerSearch,
        }
      : undefined,
  });
  const customerOptions = customersQuery.data?.data ?? [];
  const isCustomerLoading = customersQuery.isFetching;

  useEffect(() => {
    if (customersQuery.data?.data) {
      customersQuery.data.data.forEach((customer) => {
        customerLabelCacheRef.current.set(
          customer.id_number,
          `${customer.id_number} - ${customer.first_name} ${customer.last_name}`,
        );
      });
    }
  }, [customersQuery.data]);

  const handleCustomerIdNumberOpenChange = (open: boolean) => {
    setCustomerIdNumberOpen(open);

    if (open) {
      setCustomerSearchTerm(filtersForm.getValues('customer_id_number') ?? '');
    }
  };

  return (
    <Form {...filtersForm}>
      <form
        onSubmit={filtersForm.handleSubmit(onFilterSubmit)}
        className="w-full grid grid-cols-1 gap-4"
      >
        <Card>
          <div className="w-full grid md:grid-cols-3 sm:grid-cols-1 gap-4 items-start">
            <FormField
              control={filtersForm.control}
              name="accountable_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Accountable Type</FormLabel>
                  <FormControl>
                    <Input placeholder="Accountable Type" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={filtersForm.control}
              name="accountable_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Accountable Id</FormLabel>
                  <FormControl>
                    <Input placeholder="Accountable Id" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={filtersForm.control}
              name="currency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Currency</FormLabel>
                  <FormControl>
                    <Input placeholder="Currency" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={filtersForm.control}
              name="direction"
              render={({ field }) => {
                return (
                  <FormItem>
                    <FormLabel>Direction</FormLabel>
                    <Select
                      value={field.value ? String(field.value) : undefined}
                      onValueChange={(val) => field.onChange(Number(val))}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Direction" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1">Sell to customer</SelectItem>
                        <SelectItem value="2">Buy from Customer</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />

            <FormField
              control={filtersForm.control}
              name="customer_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Customer Id</FormLabel>
                  <FormControl>
                    <Input placeholder="Customer Id" {...field} type="number" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={filtersForm.control}
              name="customer_id_number"
              render={({ field }) => {
                const selectedLabel =
                  (field.value &&
                    customerLabelCacheRef.current.get(field.value)) ||
                  field.value ||
                  'Search by ID number';

                return (
                  <FormItem className="flex flex-col">
                    <FormLabel>Customer ID Number</FormLabel>
                    <Popover
                      open={customerIdNumberOpen}
                      onOpenChange={handleCustomerIdNumberOpenChange}
                    >
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            type="button"
                            variant="outline"
                            role="combobox"
                            className={cn(
                              'w-full justify-between',
                              !field.value && 'text-muted-foreground',
                            )}
                          >
                            {selectedLabel}
                            <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-[360px] p-0">
                        <Command shouldFilter={false}>
                          <CommandInput
                            placeholder="Search customer ID number..."
                            value={customerSearchTerm}
                            onValueChange={setCustomerSearchTerm}
                          />
                          <CommandList>
                            {isCustomerLoading && (
                              <div className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground">
                                <Loader2 className="size-4 animate-spin" />
                                Searching customers...
                              </div>
                            )}
                            {field.value && (
                              <CommandGroup heading="Quick actions">
                                <CommandItem
                                  value="clear-selection"
                                  onSelect={() => {
                                    field.onChange('');
                                    setCustomerIdNumberOpen(false);
                                  }}
                                >
                                  Clear selection
                                </CommandItem>
                              </CommandGroup>
                            )}

                            {customerOptions.length > 0 ? (
                              <CommandGroup heading="Customers">
                                {customerOptions.map((customer) => (
                                  <CommandItem
                                    key={customer.id}
                                    value={customer.id_number}
                                    onSelect={() => {
                                      field.onChange(customer.id_number);
                                      customerLabelCacheRef.current.set(
                                        customer.id_number,
                                        `${customer.id_number} - ${customer.first_name} ${customer.last_name}`,
                                      );
                                      setCustomerIdNumberOpen(false);
                                    }}
                                    className="items-start"
                                  >
                                    <div className="flex flex-col">
                                      <span className="text-sm font-medium text-foreground">
                                        {customer.id_number}
                                      </span>
                                      <span className="text-xs text-muted-foreground">
                                        {customer.first_name} {customer.last_name} ·{' '}
                                        {customer.mobile_number}
                                      </span>
                                    </div>
                                    <Check
                                      className={cn(
                                        'ml-auto size-4',
                                        field.value === customer.id_number
                                          ? 'opacity-100'
                                          : 'opacity-0',
                                      )}
                                    />
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            ) : (
                              !isCustomerLoading && (
                                <div className="px-3 py-2 text-sm text-muted-foreground">
                                  No customers found.
                                </div>
                              )
                            )}
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />

            <FormField
              control={filtersForm.control}
              name="from_date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>From Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={'outline'}
                          className={cn(
                            'w-full pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground',
                          )}
                        >
                          {field.value ? (
                            format(field.value, 'PPP')
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date > new Date() || date < new Date('1900-01-01')
                        }
                        captionLayout="dropdown"
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={filtersForm.control}
              name="to_date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>To Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={'outline'}
                          className={cn(
                            'w-full pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground',
                          )}
                        >
                          {field.value ? (
                            format(field.value, 'PPP')
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date > new Date() || date < new Date('1900-01-01')
                        }
                        captionLayout="dropdown"
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex flex-row gap-2 align-middle">
            <Button onClick={onReset} variant="outline">
              Reset
            </Button>
            <Button type="submit">
              <SearchIcon />
              Filter
            </Button>
          </div>
        </Card>
      </form>
    </Form>
  );
};

export default FiltersForm;
