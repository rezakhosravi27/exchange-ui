import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

type SheetSide = 'top' | 'bottom' | 'left' | 'right';

type MoreDetailsSheetProps = {
  open: boolean;
  handleOpenChange: (open: boolean) => void;
  title: string;
  children?: ReactNode;
  side?: SheetSide;
};

const MoreDetailsSheet = ({
  open,
  handleOpenChange,
  title,
  children,
  side = 'left',
}: MoreDetailsSheetProps) => {
  const closeButtonPosition =
    side === 'right' ? 'top-4 right-4' : side === 'left' ? 'top-4 left-4' : 'top-4 right-4';

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetClose asChild>
            <button
              className={`absolute ${closeButtonPosition} rounded hover:bg-muted`}
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </SheetClose>
        </SheetHeader>
        <div className="px-4 h-full overflow-y-auto">{children}</div>
      </SheetContent>
    </Sheet>
  );
};

export default MoreDetailsSheet;
