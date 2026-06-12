import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import {
  customersFiltersFormSchema,
  type CustomersFiltersFormValues,
} from '../schemas/customersFiltersForm.schema';
import type { CustomersFilters } from '../types/customersFilters.type';

type UseCustomersFiltersViewModelProps = {
  applyFilters: (filters: CustomersFilters) => void;
  defaultValues: CustomersFiltersFormValues;
};

const sanitizeFilters = (values: CustomersFiltersFormValues): CustomersFilters => {
  return {
    from_date: values.from_date ? format(values.from_date, 'yyyy-MM-dd') : undefined,
    to_date: values.to_date ? format(values.to_date, 'yyyy-MM-dd') : undefined,
    first_name: values.first_name?.trim() || undefined,
    last_name: values.last_name?.trim() || undefined,
    email: values.email?.trim() || undefined,
    id_number: values.id_number?.trim() || undefined,
    mobile_number: values.mobile_number?.trim() || undefined,
  };
};

const useCustomersFiltersViewModel = ({
  applyFilters,
  defaultValues,
}: UseCustomersFiltersViewModelProps) => {
  const filtersForm = useForm<CustomersFiltersFormValues>({
    resolver: zodResolver(customersFiltersFormSchema),
    defaultValues,
  });

  useEffect(() => {
    filtersForm.reset(defaultValues);
  }, [defaultValues, filtersForm]);

  const onFilterSubmit = (values: CustomersFiltersFormValues) => {
    const sanitized = sanitizeFilters(values);
    applyFilters(sanitized);
  };

  const handleClear = () => {
    filtersForm.reset({
      from_date: undefined,
      to_date: undefined,
      first_name: '',
      last_name: '',
      email: '',
      id_number: '',
      mobile_number: '',
    });
    applyFilters({});
  };

  return {
    filtersForm,
    onFilterSubmit,
    handleClear,
  };
};

export default useCustomersFiltersViewModel;
