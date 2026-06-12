import { useState } from 'react';
import type { OldFiltersFormType } from '../types/filtersForm.type';
import type { PaginationState } from '@tanstack/react-table';

const rootViewModel = () => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [filterValues, setFilterValues] = useState<OldFiltersFormType>({});

  const applyFilters = (filters: OldFiltersFormType) => setFilterValues(filters);

  return {
    filters: {
      applyFilters,
      filterValues,
    },
    pagination: {
      pagination,
      setPagination,
    },
  };
};

export default rootViewModel;
