import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { formatInTimeZone } from 'date-fns-tz';
import { format } from 'date-fns';
import { TRADE_TRANSACTIONS_KEY } from '../services/getTradeTransactions';
import { useCreate } from '../services/createTradeTransaction';
import { createTradeTransactionFormSchema } from '../schema/createTradeTransactionForm.schema';
import type { accountableTypeSchema } from '../schema/createTradeTransactionForm.schema';
import type { CreateTradeTransactionFormType } from '../types/createTradeTransactionForm.type';
import type z from 'zod';
import type { UIEventHandler } from 'react';
import { handleError } from '@/shared/errors/handleError';
import { useInfiniteCustomers } from '@/features/costumers/list/services/getCostumers';
import { useGetCostumer } from '@/features/costumers/list/services/getCostumer';
import { useGetCurrencyPrices } from '@/features/currency-price/list/services/getCurrencyPrices';

type AddViewModelProps = {
  onDialogOpenChange?: (open: boolean) => void;
};

const createViewModel = ({ onDialogOpenChange }: AddViewModelProps) => {
  const queryClient = useQueryClient();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [selectedCostumerId, setSelectedCostumerId] = useState<
    number | undefined
  >();
  const [totalIRT, setTotalIRT] = useState('');

  const infiniteCostumers = useInfiniteCustomers();
  const costumers =
    infiniteCostumers.data?.pages.flatMap((page) => page.data) ?? [];

  const onScrollEndCapture: UIEventHandler<HTMLDivElement> = () => {
    if (
      infiniteCostumers.hasNextPage &&
      !infiniteCostumers.isFetchingNextPage
    ) {
      infiniteCostumers.fetchNextPage();
    }
  };

  const customer = useGetCostumer({
    id: selectedCostumerId,
    enabled:
      selectedCostumerId && selectedCostumerId !== undefined ? true : false,
  });

  const currencyPrices = useGetCurrencyPrices({
    pagination: { pageIndex: 0, pageSize: 10000000 },
  });

  const createMutation = useCreate({
    onSuccess: () => {
      toast.success('Transaction created');
      queryClient.invalidateQueries({ queryKey: [TRADE_TRANSACTIONS_KEY] });
      onDialogOpenChange?.(false);
    },
    onError: (error) => {
      handleError<CreateTradeTransactionFormType>(error, {
        setError: createForm.setError,
      });
    },
  });

  const createForm = useForm<CreateTradeTransactionFormType>({
    resolver: zodResolver(createTradeTransactionFormSchema),
    defaultValues: {
      happened_at: formatInTimeZone(
        new Date(),
        timeZone,
        "yyyy-MM-dd'T'HH:mm:ssXXX",
      ),
      clearing_date: format(new Date(), 'yyyy-MM-dd'),
      is_urgent: false,
    },
  });

  useEffect(() => {
    setSelectedCostumerId(createForm.watch('customer'));
  }, [createForm.watch('customer')]);

  useEffect(() => {
    const amount = createForm.watch('amount');
    const rate = createForm.watch('rate_irt');

    if (
      amount &&
      rate &&
      /^\d+(\.\d+)?$/.test(amount) &&
      /^\d+(\.\d+)?$/.test(rate)
    ) {
      const total = Number(amount) * Number(rate);
      setTotalIRT(total.toLocaleString('en-US')); // formatted with commas
    } else {
      setTotalIRT('');
    }
  }, [createForm.watch('amount'), createForm.watch('rate_irt')]);

  useEffect(() => {
    const accountValue = createForm.watch('account');

    if (accountValue) {
      const [type, id] = accountValue.split('-');
      createForm.setValue('accountable_id', Number(id));
      createForm.setValue(
        'accountable_type',
        type as z.infer<typeof accountableTypeSchema>,
      );
    }
  }, [createForm.watch('account')]);

  useEffect(() => {
    const currencyValue = createForm.watch('currency');
    const direction = createForm.watch('direction');

    if (currencyValue) {
      const currencyPrice = currencyPrices.data?.data.find(
        (currency) => currency.id == currencyValue,
      );

      if (currencyPrice) {
        const resolvedRate =
          direction === 2 ? currencyPrice.sell_price : currencyPrice.buy_price;
        if (resolvedRate) {
          createForm.setValue('rate_irt', resolvedRate);
        }
      }
    }
  }, [createForm.watch('currency'), createForm.watch('direction')]);

  const onAddSubmit = (values: CreateTradeTransactionFormType) => {
    createMutation.mutate(values);
  };

  const onCancel = () => {
    createForm.reset();
    onDialogOpenChange?.(false);
  };

  return {
    createForm,
    onAddSubmit,
    createMutation,
    onCancel,
    costumers,
    infiniteCostumers,
    onScrollEndCapture,
    customer,
    currencyPrices,
    totalIRT,
  };
};

export default createViewModel;
