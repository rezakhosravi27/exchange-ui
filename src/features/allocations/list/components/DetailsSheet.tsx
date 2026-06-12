import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { formatToLocalDate } from '@/shared/utils/date-format';
import { buildAccountDisplayRows, formatAccountType } from '../utils/accountDetails';
import type { z } from 'zod';
import type { tradeAllocationItemSchema } from '../schema/tradeAllocationItem.schema';

type DetailsSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: React.ReactNode;
  selectedItem?: z.infer<typeof tradeAllocationItemSchema> | null;
};

export default function DetailsSheet({
  title,
  open,
  onOpenChange,
  selectedItem,
}: DetailsSheetProps) {
  const fromAccountType =
    formatAccountType(selectedItem?.from_accountable?.type) ?? '-';
  const toAccountType =
    formatAccountType(selectedItem?.to_accountable?.type) ?? '-';
  const fromRows = buildAccountDisplayRows(selectedItem?.from_accountable);
  const toRows = buildAccountDisplayRows(selectedItem?.to_accountable);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-2xl overflow-y-auto bg-background px-6 py-5">
        <SheetHeader>
          <SheetTitle className="text-xl font-semibold tracking-tight">
            {title ?? 'Transaction Details'}
          </SheetTitle>
        </SheetHeader>

        <div>
          {/* Account Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="shadow-sm border-muted/40">
              <CardContent className="p-4">
                <h3 className="text-base font-semibold mb-3 text-primary">
                  From Account
                </h3>
                <div className="space-y-1.5 text-sm text-muted-foreground">
                  <InfoRow label="Account Type" value={fromAccountType} />
                  {fromRows.length > 0 ? (
                    fromRows.map(({ key, label, value }) => (
                      <InfoRow key={key} label={label} value={value} />
                    ))
                  ) : (
                    <p className="italic">No additional account details.</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-muted/40">
              <CardContent className="p-4">
                <h3 className="text-base font-semibold mb-3 text-primary">
                  To Account
                </h3>
                <div className="space-y-1.5 text-sm text-muted-foreground">
                  <InfoRow label="Account Type" value={toAccountType} />
                  {toRows.length > 0 ? (
                    toRows.map(({ key, label, value }) => (
                      <InfoRow key={key} label={label} value={value} />
                    ))
                  ) : (
                    <p className="italic">No additional account details.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <Separator className="my-2" />

          {/* Transaction Summary */}
          <Card className="shadow-sm border-muted/40">
            <CardContent className="p-4 space-y-4">
              <h3 className="text-base font-semibold text-primary mb-2">
                Transaction Summary
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-muted-foreground">
                <InfoRow label="Buy FX" value={selectedItem?.buy_amount_fx} />
                <InfoRow label="Sell FX" value={selectedItem?.sell_amount_fx} />
                <InfoRow label="Buy IRT" value={selectedItem?.buy_amount_irt} />
                <InfoRow
                  label="Sell IRT"
                  value={selectedItem?.sell_amount_irt}
                />
                <InfoRow label="Profit IRT" value={selectedItem?.profit_irt} />
                <InfoRow
                  label="Clearing Date"
                  value={selectedItem?.clearing_date}
                />
                <InfoRow
                  label="Created At"
                  value={formatToLocalDate(selectedItem?.created_at)}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/** Small helper component for cleaner value display */
function InfoRow({ label, value }: { label: string; value?: React.ReactNode }) {
  const displayValue =
    typeof value === 'string' && value.trim().length === 0 ? '-' : value ?? '-';
  return (
    <p>
      <span className="font-medium text-foreground">{label}:</span>{' '}
      <span className="text-muted-foreground">{displayValue}</span>
    </p>
  );
}
