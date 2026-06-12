import type { ZelleItemType } from '../types/zelleItem.type';

import MoreDetailsSheet from '@/shared/components/MoreDetailsSheet';
import { Badge } from '@/components/ui/badge';
import { TypographyMuted, TypographyP } from '@/components/ui/typography';

type DetailsSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedItem: ZelleItemType | null;
};

const DetailRow = ({
  label,
  value,
}: {
  label: string;
  value?: string | number;
}) => (
  <div className="grid grid-cols-3 gap-2">
    <TypographyMuted>{label}</TypographyMuted>
    <div className="col-span-2">
      <TypographyP>{value ?? '-'}</TypographyP>
    </div>
  </div>
);

const DetailsSheet = ({ open, onOpenChange, selectedItem }: DetailsSheetProps) => {
  return (
    <MoreDetailsSheet
      open={open}
      handleOpenChange={onOpenChange}
      title="Zelle Account Details"
    >
      {selectedItem ? (
        <div className="space-y-4 py-4">
          <DetailRow label="Account Holder" value={selectedItem.account_holder} />
          <DetailRow label="Alias" value={selectedItem.zelle_alis} />
          <DetailRow label="Alias Type" value={selectedItem.alias_type} />
          <DetailRow label="Customer" value={selectedItem.customer_name} />
          <div className="grid grid-cols-3 gap-2 items-center">
            <TypographyMuted>Status</TypographyMuted>
            <div className="col-span-2">
              <Badge variant={selectedItem.is_active ? 'secondary' : 'destructive'}>
                {selectedItem.is_active ? 'Active' : 'Inactive'}
              </Badge>
            </div>
          </div>
          <DetailRow label="Created At" value={selectedItem.created_at} />
          <DetailRow label="Updated At" value={selectedItem.updated_at} />
        </div>
      ) : (
        <TypographyMuted>No account selected.</TypographyMuted>
      )}
    </MoreDetailsSheet>
  );
};

export default DetailsSheet;
