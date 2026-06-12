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
import { Button } from '@/components/ui/button';

type Props = {
  buyCustomers: number;
  sellCustomers: number;
  todayLabel: string;
  href?: string;
  linkLabel?: string;
};

const formatNumber = (value?: number) => {
  if (typeof value !== 'number' || Number.isNaN(value)) return '—';
  return value.toLocaleString();
};

const BuySellCustomersCard = ({
  buyCustomers,
  sellCustomers,
  todayLabel,
  href = '/transactions',
  linkLabel = 'View transactions',
}: Props) => {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>Customers with Buy & Sell (Today)</CardDescription>
        <CardAction className="flex items-center gap-2">
          <Badge variant="outline" className="hidden md:block">
            <TrendingUp /> As of {todayLabel}
          </Badge>
          <Button asChild variant="outline" size="sm">
            <Link to={href}>{linkLabel}</Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col">
            <span className="text-muted-foreground text-sm">Buy Customers</span>
            <span className="text-2xl font-semibold tabular-nums">
              {formatNumber(buyCustomers)}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-muted-foreground text-sm">
              Sell Customers
            </span>
            <span className="text-2xl font-semibold tabular-nums">
              {formatNumber(sellCustomers)}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="text-muted-foreground">
          Unique customers who traded today.
        </div>
      </CardFooter>
    </Card>
  );
};

export default BuySellCustomersCard;
