import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { filtersFormSchema } from '../schemas/filtersForm.schema';
import type { FiltersFormType } from '../types/filtersForm.type';

type FiltersViewModelProps = {
  applyFilters: (filters: FiltersFormType) => void;
};

const filtersViewModel = ({ applyFilters }: FiltersViewModelProps) => {
  const filtersForm = useForm<FiltersFormType>({
    resolver: zodResolver(filtersFormSchema),
    defaultValues: {
      mobile_number: '',
      id_number: '',
      email: '',
    },
  });

  const onFilterSubmit = (values: FiltersFormType) => {
    applyFilters(values);
  };

  return { filtersForm, onFilterSubmit };
};

export default filtersViewModel;
