import { toast } from 'sonner';
import { useGetExportTradeTransactions } from '../services/exportTradeTransactions';
import type { PaginationState } from '@tanstack/react-table';
import type { FiltersFormType } from '../types/filtersForm.type';

type ExportViewModelProps = {
  pagination: PaginationState;
  filters: FiltersFormType;
};

const exportViewModel = ({ pagination, filters }: ExportViewModelProps) => {
  const exportMutation = useGetExportTradeTransactions({
    onSuccess: (data) => {
      const url = data?.data?.url;
      const filename = data?.data?.filename ?? 'download.xlsx';

      if (url) {
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onExportClick = () => {
    exportMutation.mutate({
      pagination,
      filters,
    });
  };

  return { exportMutation, onExportClick };
};

export default exportViewModel;
