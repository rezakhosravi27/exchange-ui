import { Loader2Icon, Share } from 'lucide-react';
import exportViewModel from '../view-models/exportViewModel';
import type { PaginationState } from '@tanstack/react-table';
import type { FiltersFormType } from '../types/filtersForm.type';
import { Button } from '@/components/ui/button';

type ExportButtonProps = {
  pagination: PaginationState;
  filters: FiltersFormType;
};

const ExportButton = ({ filters, pagination }: ExportButtonProps) => {
  const { exportMutation, onExportClick } = exportViewModel({
    filters,
    pagination,
  });

  return (
    <Button onClick={onExportClick} disabled={exportMutation.isPending}>
      {exportMutation.isPending ? (
        <Loader2Icon className="animate-spin" />
      ) : (
        <Share className="size-4" />
      )}
      Export
    </Button>
  );
};

export default ExportButton;
