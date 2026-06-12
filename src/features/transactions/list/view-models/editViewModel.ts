import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { editTradeTransactionFormSchema } from '../schema/editTradeTransactionForm.schema';
import { useUpdateTradeTransaction } from '../services/updateTradeTransaction';
import { TRADE_TRANSACTIONS_KEY } from '../services/getTradeTransactions';
import type z from 'zod';
import type { EditTradeTransactionFormType } from '../types/editTradeTransactionForm.type';
import type { TradeTransactionItem } from '../types/tradeTransactionItem.type';
import type { accountableTypeSchema } from '../schema/createTradeTransactionForm.schema';
import { useGetCurrencyPrices } from '@/features/currency-price/list/services/getCurrencyPrices';
import { handleError } from '@/shared/errors/handleError';
import { useGetCostumer } from '@/features/costumers/list/services/getCostumer';

type EditViewModelProps = {
  selectedItem: TradeTransactionItem | null;
  onDialogOpenChange: (open: boolean) => void;
};

const resolveCustomerId = (transaction: TradeTransactionItem | null) => {
  const directCustomerId =
    typeof transaction?.customer_id === 'number'
      ? transaction.customer_id
      : undefined;
  const customerObjectId = (
    transaction as { customer?: { id?: number } } | null | undefined
  )?.customer?.id;
  const accountableCustomerId = (
    transaction as { accountable?: { customer_id?: number } } | null | undefined
  )?.accountable?.customer_id;
  const accountableCustomerObjectId = (
    transaction as
      | { accountable?: { customer?: { id?: number } } }
      | null
      | undefined
  )?.accountable?.customer?.id;

  return (
    directCustomerId ??
    customerObjectId ??
    accountableCustomerId ??
    accountableCustomerObjectId
  );
};

const resolveDefaultValues = (
  transaction: TradeTransactionItem | null,
): EditTradeTransactionFormType => {
  const resolvedCustomerId = resolveCustomerId(transaction);
  const resolvedAccountableId =
    transaction?.accountable_id ??
    (transaction as { accountable?: { id?: number } } | null | undefined)
      ?.accountable?.id ??
    0;

  return {
    direction: transaction?.direction ?? 1,
    currency: transaction?.currency ?? 0,
    amount: transaction?.amount ?? '',
    rate_irt: transaction?.rate_irt ?? '',
    accountable_type: (transaction?.accountable_type ??
      'BankAccount') as EditTradeTransactionFormType['accountable_type'],
    accountable_id: resolvedAccountableId,
    customer: resolvedCustomerId,
    account:
      transaction?.accountable_type && resolvedAccountableId
        ? `${transaction.accountable_type}-${resolvedAccountableId}`
        : '',
    happened_at: transaction?.happened_at ?? new Date().toISOString(),
    clearing_date:
      transaction?.clearing_date ?? format(new Date(), 'yyyy-MM-dd'),
    is_urgent: transaction?.is_urgent ?? false,
  };
};

const editViewModel = ({
  selectedItem,
  onDialogOpenChange,
}: EditViewModelProps) => {
  const queryClient = useQueryClient();
  const [totalIRT, setTotalIRT] = useState('');
  const initialCustomerId = resolveCustomerId(selectedItem);
  const [selectedCostumerId, setSelectedCostumerId] = useState<
    number | undefined
  >(typeof initialCustomerId === 'number' ? initialCustomerId : undefined);

  const editForm = useForm<EditTradeTransactionFormType>({
    resolver: zodResolver(editTradeTransactionFormSchema),
    defaultValues: resolveDefaultValues(selectedItem),
  });
  const skipRateSyncRef = useRef(false);

  useEffect(() => {
    editForm.reset(resolveDefaultValues(selectedItem));
    skipRateSyncRef.current = true;
  }, [selectedItem]);

  useEffect(() => {
    if (selectedItem?.rate_irt) {
      editForm.setValue('rate_irt', selectedItem.rate_irt, {
        shouldDirty: false,
        shouldTouch: false,
      });
    }
  }, [selectedItem?.rate_irt]);

  useEffect(() => {
    const resolvedCustomerId = resolveCustomerId(selectedItem);

    setSelectedCostumerId(
      typeof resolvedCustomerId === 'number' ? resolvedCustomerId : undefined,
    );
    if (typeof resolvedCustomerId === 'number') {
      editForm.setValue('customer', resolvedCustomerId);
    }
  }, [selectedItem]);

  useEffect(() => {
    const resolvedAccountableId =
      selectedItem?.accountable_id ??
      (selectedItem as { accountable?: { id?: number } } | null | undefined)
        ?.accountable?.id;

    if (resolvedAccountableId !== undefined && resolvedAccountableId !== null) {
      editForm.setValue('accountable_id', resolvedAccountableId);
    }
  }, [selectedItem]);

  const customer = useGetCostumer({
    id: selectedCostumerId,
    enabled: typeof selectedCostumerId === 'number',
  });

  useEffect(() => {
    const amount = editForm.watch('amount');
    const rate = editForm.watch('rate_irt');

    if (
      amount &&
      rate &&
      /^\d+(\.\d+)?$/.test(amount) &&
      /^\d+(\.\d+)?$/.test(rate)
    ) {
      const total = Number(amount) * Number(rate);
      setTotalIRT(total.toLocaleString('en-US'));
    } else {
      setTotalIRT('');
    }
  }, [editForm.watch('amount'), editForm.watch('rate_irt')]);

  const currencyPrices = useGetCurrencyPrices({
    pagination: { pageIndex: 0, pageSize: 10000000 },
  });

  useEffect(() => {
    const customerValue = editForm.watch('customer');
    if (typeof customerValue === 'number' && !Number.isNaN(customerValue)) {
      setSelectedCostumerId(customerValue);
      return;
    }

    if (typeof customerValue === 'string') {
      const parsedCustomerId = Number(customerValue);
      setSelectedCostumerId(
        Number.isNaN(parsedCustomerId) ? undefined : parsedCustomerId,
      );
      return;
    }

    setSelectedCostumerId(undefined);
  }, [editForm.watch('customer')]);

  useEffect(() => {
    const accountValue = editForm.watch('account');

    if (accountValue) {
      const [type, id] = accountValue.split('-');
      editForm.setValue(
        'accountable_type',
        type as z.infer<typeof accountableTypeSchema>,
      );
      editForm.setValue('accountable_id', Number(id));
    }
  }, [editForm.watch('account')]);

  useEffect(() => {
    const currencyValue = editForm.watch('currency');
    const direction = editForm.watch('direction');

    if (skipRateSyncRef.current) {
      skipRateSyncRef.current = false;
      return;
    }

    if (currencyValue) {
      const currencyPrice = currencyPrices.data?.data.find(
        (currency) => currency.id == currencyValue,
      );

      if (currencyPrice) {
        const resolvedRate =
          direction === 2 ? currencyPrice.sell_price : currencyPrice.buy_price;
        if (resolvedRate) {
          editForm.setValue('rate_irt', resolvedRate);
        }
      }
    }
  }, [editForm.watch('currency'), editForm.watch('direction')]);

  const editMutation = useUpdateTradeTransaction({
    onSuccess: () => {
      toast.success('Transaction updated');
      queryClient.invalidateQueries({ queryKey: [TRADE_TRANSACTIONS_KEY] });
      onDialogOpenChange(false);
    },
    onError: (error) => {
      handleError<EditTradeTransactionFormType>(error, {
        setError: editForm.setError,
      });
    },
  });

  const onSubmit = (values: EditTradeTransactionFormType) => {
    if (!selectedItem?.id) {
      toast.error('Transaction not found');
      return;
    }

    editMutation.mutate({ id: selectedItem.id, body: values });
  };

  return {
    editForm,
    onSubmit,
    editMutation,
    currencyPrices,
    totalIRT,
    customer,
  };
};

export default editViewModel;
