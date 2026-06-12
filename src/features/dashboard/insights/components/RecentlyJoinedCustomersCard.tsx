import { format } from 'date-fns';
import { TrendingUp } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

type Props = {
  totalCustomers: number;
  isLoading: boolean;
  isError: boolean;
  customers: Array<{
    id: number | string;
    first_name: string;
    last_name: string;
    created_at: string;
  }>;
  href?: string;
  linkLabel?: string;
};

const formatNumber = (value?: number) => {
  if (typeof value !== 'number' || Number.isNaN(value)) return '—';
  return value.toLocaleString();
};

const RecentlyJoinedCustomersCard = ({
  totalCustomers,
  isLoading,
  isError,
  customers,
  href = '/customers',
  linkLabel = 'View all',
}: Props) => {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>Customers Joined Recently</CardDescription>
        <CardAction className="flex items-center gap-2">
          <Badge variant="outline" className="hidden md:block">
            <TrendingUp /> Total {formatNumber(totalCustomers)}
          </Badge>
          <Button asChild variant="outline" size="sm">
            <Link to={href}>{linkLabel}</Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="mt-1 flex flex-col gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-16" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="text-destructive text-sm">
            Unable to load latest customers.
          </div>
        ) : (
          <ul className="mt-1 space-y-2">
            {customers.map((c) => (
              <li
                key={c.id}
                className="flex items-center justify-between text-sm"
              >
                <span className="font-medium">
                  {c.first_name} {c.last_name}
                </span>
                <span className="text-muted-foreground text-xs">
                  {format(new Date(c.created_at), 'MM/dd')}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="line-clamp-1 flex gap-2 font-medium">
          Recently added customers
          <TrendingUp className="size-4" />
        </div>
      </CardFooter>
    </Card>
  );
};

export default RecentlyJoinedCustomersCard;
