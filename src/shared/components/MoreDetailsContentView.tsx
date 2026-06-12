import type { ReactNode } from 'react';
import { Separator } from '@/components/ui/separator';
import { TypographyMuted } from '@/components/ui/typography';

type MoreDetailsContentViewProps = {
  data?: Array<{ key: ReactNode; value: ReactNode }>;
};

const MoreDetailsContentView = ({ data }: MoreDetailsContentViewProps) => {
  return (
    <>
      {data?.map((item, index) => (
        <>
          <div
            className="grid grid-cols-[35%_65%] items-center gap-4 px-4 py-3"
            key={index}
          >
            <TypographyMuted>{item.key}</TypographyMuted>
            <TypographyMuted className="text-foreground">
              {item.value}
            </TypographyMuted>
          </div>
          {index !== data.length - 1 && <Separator className="my-1" />}
        </>
      ))}
    </>
  );
};

export default MoreDetailsContentView;
