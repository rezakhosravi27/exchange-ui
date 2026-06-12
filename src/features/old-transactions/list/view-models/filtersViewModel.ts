import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { filtersFormSchema } from '../schema/filtersForm.schema';
import type { OldFiltersFormType } from '../types/filtersForm.type';

type FiltersViewModelProps = {
  applyFilters: (filters: OldFiltersFormType) => void;
};

const filtersViewModel = ({ applyFilters }: FiltersViewModelProps) => {
  const filtersForm = useForm<OldFiltersFormType>({
    resolver: zodResolver(filtersFormSchema),
    defaultValues: {
      include_accounts: true,
    },
  });

  const onFilterSubmit = (values: OldFiltersFormType) => {
    applyFilters(values);
  };

  const onReset = () => {
    filtersForm.reset({ include_accounts: true });
  };

  return { filtersForm, onFilterSubmit, onReset };
};

export default filtersViewModel;

