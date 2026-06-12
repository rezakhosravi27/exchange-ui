import type { z } from 'zod';
import type { ColumnDef } from '@tanstack/react-table';
import type { activityLogSchema } from '../schema/activityLog.schema';
import { TypographyP } from '@/components/ui/typography';

const useListTableColumns = () => {
  const columns: Array<ColumnDef<z.infer<typeof activityLogSchema>>> = [
    {
      accessorKey: 'event',
      header: 'Event',
      cell: ({ row }) => {
        return <TypographyP>{row.original.event}</TypographyP>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'logName',
      header: 'Log Name',
      cell: ({ row }) => {
        return <TypographyP>{row.original.log_name}</TypographyP>;
      },
      enableHiding: false,
    },
    {
      accessorKey: 'subject',
      header: 'Subject',
      cell: ({ row }) => <TypographyP>{row.original.subject}</TypographyP>,
    },
    {
      accessorKey: 'causer',
      header: 'Causer',
      cell: ({ row }) => <TypographyP>{row.original.causer}</TypographyP>,
    },
    {
      accessorKey: 'timestamp',
      header: 'Timestamp',
      cell: ({ row }) => <TypographyP>{row.original.timestamp}</TypographyP>,
    },
    {
      accessorKey: 'description',
      header: 'description',
      cell: ({ row }) => {
        return (
          <div
            style={{
              width: '300px',
              overflow: 'hidden',
              textWrap: 'wrap',
            }}
          >
            {row.original.description}
          </div>
        );
      },
      enableHiding: false,
    },
  ];

  return { columns };
};

export default useListTableColumns;
