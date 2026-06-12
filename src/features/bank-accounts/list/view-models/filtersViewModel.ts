import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { filtersFormSchema } from '../schema/filtersForm.schema';
import type { FiltersFormType } from '../types/filtersForm.type';

type FiltersViewModelProps = {
  applyFilters: (filters: FiltersFormType) => void;
};

const filtersViewModel = ({ applyFilters }: FiltersViewModelProps) => {
  const filtersForm = useForm<FiltersFormType>({
    resolver: zodResolver(filtersFormSchema),
    defaultValues: {
      account_number: '',
      card_number: '',
      iban: '',
      id_number: '',
      mobile_number: '',
    },
  });

  const onFilterSubmit = (values: FiltersFormType) => {
    applyFilters(values);
  };

  const onReset = () => {
    filtersForm.reset();
  };

  return { filtersForm, onFilterSubmit, onReset };
};

export default filtersViewModel;
