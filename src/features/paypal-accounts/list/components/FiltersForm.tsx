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

type SearchAndFiltersProps = {
  applyFilters: (filters: FiltersFormType) => void;
};

const FiltersForm = ({ applyFilters }: SearchAndFiltersProps) => {
  const { filtersForm, onFilterSubmit } = filtersViewModel({ applyFilters });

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
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Email" {...field} />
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
                  <FormLabel>Id Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Id Number" {...field} />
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
