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
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

type FiltersFormProps = {
  applyFilters: (filters: FiltersFormType) => void;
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
          <div className="w-full grid gap-4 items-start sm:grid-cols-1 md:grid-cols-3">
            <FormField
              control={filtersForm.control}
              name="mobile_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mobile Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Mobile Number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={filtersForm.control}
              name="account_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Account Number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={filtersForm.control}
              name="card_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Card Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Card Number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={filtersForm.control}
              name="iban"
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
              control={filtersForm.control}
              name="id_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ID Number</FormLabel>
                  <FormControl>
                    <Input placeholder="ID Number" {...field} />
                  </FormControl>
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
