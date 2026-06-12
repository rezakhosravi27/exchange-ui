import { useCallback } from 'react';
import { Loader2Icon, Share } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useExportCustomers } from '../services/exportCustomers';
import type { CustomersFilters } from '../../list/types/customersFilters.type';

const sanitizeParams = (
  params: CustomersFilters,
): Record<string, string> => {
  return Object.entries(params).reduce<Record<string, string>>(
    (acc, [key, value]) => {
      if (typeof value === 'string' && value.trim() !== '') {
        acc[key] = value;
      }
      return acc;
    },
    {},
  );
};

type CustomersExportButtonProps = {
  filters: CustomersFilters;
  className?: string;
  label?: string;
};

export const CustomersExportButton = ({
  filters,
  className,
  label = 'Export Customers',
}: CustomersExportButtonProps) => {
  const exportMutation = useExportCustomers();

  const handleDownload = useCallback(
    (url: string, filename?: string) => {
      const anchor = document.createElement('a');
      anchor.href = url;
      if (filename) {
        anchor.download = filename;
      } else {
        anchor.target = '_blank';
        anchor.rel = 'noopener';
      }
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    },
    [],
  );

  const handleExport = useCallback(async () => {
    try {
      const payload = sanitizeParams(filters);
      const result = await exportMutation.mutateAsync(payload);

      if (result.type === 'link') {
        handleDownload(result.url);
        toast.success('Export started. The file will download shortly.');
        return;
      }

      const blobUrl = URL.createObjectURL(result.blob);
      handleDownload(blobUrl, result.filename);
      URL.revokeObjectURL(blobUrl);
      toast.success('Export complete. The file has been downloaded.');
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to generate export. Please try again later.';
      toast.error(message);
    }
  }, [exportMutation, filters, handleDownload]);

  return (
    <Button
      type="button"
      onClick={() => {
        void handleExport();
      }}
      disabled={exportMutation.isPending}
      className={className}
    >
      {exportMutation.isPending ? (
        <Loader2Icon className="mr-2 size-4 animate-spin" />
      ) : (
        <Share className="mr-2 size-4" />
      )}
      {label}
    </Button>
  );
};

export default CustomersExportButton;
