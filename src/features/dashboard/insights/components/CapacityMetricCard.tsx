import { TrendingUp } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

const formatNumber = (value?: number) => {
  if (typeof value !== 'number' || Number.isNaN(value)) return '—';
  return value.toLocaleString();
};

type Props = {
  title: string;
  value?: number;
  description: string;
  badge: string;
  href?: string;
  linkLabel?: string;
  state: {
    isLoading: boolean;
    isError: boolean;
    error: string;
  };
};

const CapacityMetricCard = ({
  title,
  value,
  description,
  state,
  href = '/capacity',
  linkLabel = 'Open',
}: Props) => {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        {state.isLoading ? (
          <Skeleton className="h-9 w-32" />
        ) : state.isError ? (
          <div className="text-sm text-destructive">{state.error}</div>
        ) : (
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {formatNumber(value)}
          </CardTitle>
        )}
        <CardAction className="flex items-center gap-2">
          <TrendingUp className="size-4" />
          <Button asChild variant="outline" size="sm">
            <Link to={href}>{linkLabel}</Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="text-muted-foreground">{description}</div>
      </CardFooter>
    </Card>
  );
};

export default CapacityMetricCard;
