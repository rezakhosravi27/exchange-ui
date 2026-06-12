import { detailsUserViewModel } from '../view-models/detailsUserViewModel';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { TypographyP } from '@/components/ui/typography';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

type DetailsSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  id?: number;
};

function DetailsSheet({
  title,
  description,
  children,
  id,
  open,
  onOpenChange,
}: DetailsSheetProps) {
  const { userResponse } = detailsUserViewModel({ id, open });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader className="p-3">
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        {userResponse.error && (
          <TypographyP className="text-destructive">
            {userResponse.error.message}
          </TypographyP>
        )}
        {userResponse.isLoading && <div>loading...</div>}
        {userResponse.isSuccess && children}
        <Card className="p-0">
          <div className="grid grid-cols-[30%_80%] px-3 w-full">
            <TypographyP className="text-muted-foreground">
              First Name
            </TypographyP>
            <TypographyP className="text-center">
              {userResponse.data?.first_name}
            </TypographyP>
          </div>
          <Separator className="m-0" />
          <div className="grid grid-cols-[30%_80%] px-3 w-full">
            <TypographyP className="text-muted-foreground">
              Last Name
            </TypographyP>
            <TypographyP className="text-center">
              {userResponse.data?.last_name}
            </TypographyP>
          </div>
          <Separator className="m-0" />
          <div className="grid grid-cols-[30%_80%] px-3 w-full">
            <TypographyP className="text-muted-foreground">
              Username
            </TypographyP>
            <TypographyP className="text-center">
              {userResponse.data?.username}
            </TypographyP>
          </div>
          <Separator className="m-0" />
          <div className="grid grid-cols-[30%_80%] px-3 w-full">
            <TypographyP className="text-muted-foreground">Email</TypographyP>
            <TypographyP className="text-center">
              {userResponse.data?.email}
            </TypographyP>
          </div>
          <Separator className="m-0" />
          <div className="grid grid-cols-[30%_80%] px-3 w-full">
            <TypographyP className="text-muted-foreground">
              Mobile Number
            </TypographyP>
            <TypographyP className="text-center">
              {userResponse.data?.mobile_number}
            </TypographyP>
          </div>
          <Separator className="m-0" />
          <div className="grid grid-cols-[30%_80%] px-3 w-full">
            <TypographyP className="text-muted-foreground">
              National Code
            </TypographyP>
            <TypographyP className="text-center">
              {userResponse.data?.national_code}
            </TypographyP>
          </div>
          <Separator className="m-0" />
          <div className="grid grid-cols-[30%_80%] px-3 w-full">
            <TypographyP className="text-muted-foreground">Role</TypographyP>
            <TypographyP className="text-center">
              {userResponse.data?.role?.map((role) => role)}
            </TypographyP>
          </div>
          <Separator className="m-0" />
        </Card>
      </SheetContent>
    </Sheet>
  );
}

export default DetailsSheet;
