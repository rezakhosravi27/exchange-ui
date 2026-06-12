import { SearchIcon } from 'lucide-react';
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
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface FiltersFormProps {
  applyFilters: (filters: FiltersFormType) => void;
}

const FiltersForm = ({ applyFilters }: FiltersFormProps) => {
  const { filtersForm, onFilterSubmit } = filtersViewModel({ applyFilters });

  return (
    <Form {...filtersForm}>
      <form
        onSubmit={filtersForm.handleSubmit(onFilterSubmit)}
        className="w-full grid grid-cols-1 gap-4"
      >
        <Card>
          <div className="grid gap-4 items-start md:grid-cols-[repeat(3,minmax(0,1fr))]">
            <FormField
              control={filtersForm.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date</FormLabel>
                  <FormControl>
                    <Input type="date" placeholder="YYYY-MM-DD" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={filtersForm.control}
              name="transaction_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Transaction ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Transaction ID" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={filtersForm.control}
              name="include_accounts"
              render={({ field }) => (
                <FormItem className="flex flex-col justify-end gap-2">
                  <FormLabel>Include Accounts</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                      <span className="text-sm text-muted-foreground">
                        Toggle to include related accounts
                      </span>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div>
            <Button type="submit" className="w-full flex">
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
