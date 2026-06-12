import { CalendarIcon, SearchIcon } from 'lucide-react';
import { format } from 'date-fns';
import filtersViewModel from '../view-models/filtersViewModel';
import type { OldFiltersFormType } from '../types/filtersForm.type';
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
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type FiltersFormProps = {
  applyFilters: (filters: OldFiltersFormType) => void;
};

const FiltersForm = ({ applyFilters }: FiltersFormProps) => {
  const { filtersForm, onFilterSubmit, onReset } = filtersViewModel({
    applyFilters,
  });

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
              render={({ field }) => (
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
                      <SelectItem value="1">Sell to customer</SelectItem>
                      <SelectItem value="2">Buy from customer</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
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
              name="from_date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>From Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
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
                          variant="outline"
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
              name="include_accounts"
              render={({ field }) => (
                <div className="flex flex-col gap-2">
                  <FormLabel>Include accounts</FormLabel>
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-2 shadow-sm">
                    <div className="space-y-0.5">
                      <FormLabel>Include accounts</FormLabel>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                </div>
              )}
            />
          </div>

          <div className="flex flex-row gap-2 align-middle">
            <Button onClick={onReset} variant="outline" type="button">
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
