import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Resolver } from 'react-hook-form';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { formatInTimeZone } from 'date-fns-tz';
import { format } from 'date-fns';
import { OLD_TRADE_TRANSACTIONS_KEY } from '../services/getOldTradeTransactions';
import { useCreateOld } from '../services/createOldTradeTransaction';
import { createOldTradeTransactionFormSchema } from '../schema/createOldTradeTransactionForm.schema';
import type { FieldErrors } from 'react-hook-form';
import type { CreateOldTradeTransactionFormType } from '../types/createOldTradeTransactionForm.type';
import type { CreateOldTradeTransaction } from '../types/createOldTradeTransaction.type';
import { handleError } from '@/shared/errors/handleError';
import type z from 'zod';
import {
  oldAccountSnapshotSchema,
  oldCustomerSnapshotSchema,
} from '../schema/createOldTradeTransaction.schema';
import { useGetCurrencyPrices } from '@/features/currency-price/list/services/getCurrencyPrices';

const getInitialValues = (
  timeZone: string,
): CreateOldTradeTransactionFormType => ({
  direction: 1,
  currency: Number.NaN as unknown as number,
  amount: '',
  rate_irt: '',
  happened_at: formatInTimeZone(
    new Date(),
    timeZone,
    "yyyy-MM-dd'T'HH:mm:ssXXX",
  ),
  clearing_date: format(new Date(), 'yyyy-MM-dd'),
  status: 'active',
  notes: '',
  account_type: 'BankAccount',
  account_id: undefined,
  customer_id: undefined,
  customer_snapshot: {
    id: undefined,
    customer_id: undefined,
    full_name: '',
    first_name: '',
    last_name: '',
    email: '',
    mobile_number: '',
    mobile: '',
    id_number: '',
    id_type: '',
    address: '',
    postal_code: '',
    country_of_issue: '',
    province_of_issue: '',
    birth_date: '',
  },
  account_snapshot: {
    id: undefined,
    account_holder: '',
    email: '',
    phone_number: '',
    mobile_number: '',
    id_number: '',
    card_number: '',
    account_number: '',
    iban: '',
    country_name: '',
    country: '',
    bank_name: '',
    swift_bic: '',
    routing_number: '',
    zelle_alis: '',
    alias_type: '',
    security_question: '',
    security_answer: '',
    receiving_bank: '',
  },
});

const cleanSnapshot = <T extends Record<string, unknown>>(obj: T): T => {
  const cleaned = Object.fromEntries(
    Object.entries(obj).filter(([, value]) => {
      if (value === undefined || value === null) return false;
      if (typeof value === 'string') {
        return value.trim().length > 0;
      }
      return true;
    }),
  );
  return cleaned as T;
};

const createViewModel = () => {
  const queryClient = useQueryClient();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [totalIRT, setTotalIRT] = useState('');

  const currencyPrices = useGetCurrencyPrices({
    pagination: { pageIndex: 0, pageSize: 10000000 },
  });

  const initialValues = useMemo(() => getInitialValues(timeZone), [timeZone]);

  const resolver = zodResolver(
    createOldTradeTransactionFormSchema,
  ) as unknown as Resolver<CreateOldTradeTransactionFormType>;

  const createForm = useForm<
    CreateOldTradeTransactionFormType,
    any,
    CreateOldTradeTransactionFormType
  >({
    resolver,
    defaultValues: initialValues,
    mode: 'onChange',
  });

  const createMutation = useCreateOld();

  const amountValue = createForm.watch('amount');
  const rateValue = createForm.watch('rate_irt');
  const currencyValue = createForm.watch('currency');
  const directionValue = createForm.watch('direction');
  const firstNameValue = createForm.watch('customer_snapshot.first_name');
  const lastNameValue = createForm.watch('customer_snapshot.last_name');
  const fullNameValue = createForm.watch('customer_snapshot.full_name');
  const accountHolderValue = createForm.watch(
    'account_snapshot.account_holder',
  );
  const zelleAliasValue = createForm.watch('account_snapshot.zelle_alis');
  const zelleAliasTypeValue = createForm.watch('account_snapshot.alias_type');

  useEffect(() => {
    if (
      amountValue &&
      rateValue &&
      /^\d+(\.\d+)?$/.test(amountValue) &&
      /^\d+(\.\d+)?$/.test(rateValue)
    ) {
      const total = Number(amountValue) * Number(rateValue);
      setTotalIRT(total.toLocaleString('en-US'));
    } else {
      setTotalIRT('');
    }
  }, [amountValue, rateValue]);

  useEffect(() => {
    if (!currencyValue || !currencyPrices.data) return;

    const currencyMatch = currencyPrices.data.data.find(
      (currency) => currency.id === Number(currencyValue),
    );

    if (!currencyMatch) return;

    // Use correct rate based on direction:
    // 1 = Sell to customer -> use sell_price
    // 2 = Buy from customer -> use buy_price
    const resolvedRate =
      directionValue === 2 ? currencyMatch.buy_price : currencyMatch.sell_price;

    if (resolvedRate) {
      createForm.setValue('rate_irt', String(resolvedRate), {
        shouldDirty: true,
      });
    }
  }, [currencyValue, directionValue, currencyPrices.data, createForm]);

  useEffect(() => {
    if (fullNameValue && fullNameValue.trim().length > 0) return;

    const composed = [firstNameValue, lastNameValue]
      .filter(Boolean)
      .map((value) => value?.trim())
      .filter(Boolean)
      .join(' ');

    if (composed) {
      createForm.setValue('customer_snapshot.full_name', composed, {
        shouldDirty: false,
      });
    }
  }, [firstNameValue, lastNameValue, fullNameValue, createForm]);

  // Help validation: if only one of account holder or customer full name is provided, mirror it.
  useEffect(() => {
    const fullName = createForm.getValues('customer_snapshot.full_name');
    const holder = createForm.getValues('account_snapshot.account_holder');

    if (
      (!fullName || fullName.trim().length === 0) &&
      holder &&
      holder.trim().length > 0
    ) {
      createForm.setValue('customer_snapshot.full_name', holder, {
        shouldDirty: true,
      });
    } else if (
      (!holder || holder.trim().length === 0) &&
      fullName &&
      fullName.trim().length > 0
    ) {
      createForm.setValue('account_snapshot.account_holder', fullName, {
        shouldDirty: true,
      });
    }
  }, [accountHolderValue, fullNameValue, createForm]);

  // For Zelle: if alias_type is empty but alias is present, infer a sensible default.
  useEffect(() => {
    const type = createForm.getValues('account_snapshot.alias_type');
    const alias = createForm.getValues('account_snapshot.zelle_alis');
    const currentType = type?.trim();
    const currentAlias = alias?.trim();

    if (!currentType && currentAlias) {
      const inferred = currentAlias.includes('@') ? 'email' : 'phone';
      createForm.setValue('account_snapshot.alias_type', inferred, {
        shouldDirty: true,
      });
    }
  }, [zelleAliasValue, zelleAliasTypeValue, createForm]);

  const onAddSubmit = async (values: CreateOldTradeTransactionFormType) => {
    const {
      direction,
      currency,
      amount,
      rate_irt,
      happened_at,
      clearing_date,
      status,
      notes,
      account_type,
      account_id,
      customer_id,
      customer_snapshot,
      account_snapshot,
    } = values;

    const fallbackFullName = [
      customer_snapshot.full_name,
      customer_snapshot.first_name,
      customer_snapshot.last_name,
    ]
      .filter(Boolean)
      .map((value) => value?.trim())
      .filter(Boolean)
      .join(' ');

    if (!fallbackFullName) {
      toast.error('Please provide customer details.');
      return;
    }

    const resolvedCustomerId =
      customer_snapshot.customer_id ??
      (typeof customer_id === 'number' && !Number.isNaN(customer_id)
        ? customer_id
        : undefined);

    const cleanedCustomerSnapshot = cleanSnapshot<
      z.infer<typeof oldCustomerSnapshotSchema>
    >({
      ...customer_snapshot,
      full_name: fallbackFullName,
      customer_id: resolvedCustomerId,
    });

    const cleanedAccountSnapshot = cleanSnapshot<
      z.infer<typeof oldAccountSnapshotSchema>
    >({
      ...account_snapshot,
      type: account_type,
    });

    // Adapt snapshot keys to backend expectations for specific account types
    const accountSnapshotForApi: z.infer<typeof oldAccountSnapshotSchema> = {
      ...cleanedAccountSnapshot,
    };

    if (account_type === 'ZelleAccount') {
      // Keep Zelle fields as named in the rest of the app/backend
      const zelleAlis = account_snapshot.zelle_alis?.trim();
      if (zelleAlis) accountSnapshotForApi['zelle_alis'] = zelleAlis;
      const aliasType = account_snapshot.alias_type?.trim();
      if (aliasType) accountSnapshotForApi['alias_type'] = aliasType;
    }

    if (account_type === 'SwishAccount') {
      // Backend expects: swish_number; map from phone_number/mobile
      const swishNumber =
        account_snapshot.swish_number?.trim() ||
        account_snapshot.phone_number?.trim() ||
        account_snapshot.mobile_number?.trim() ||
        customer_snapshot.mobile_number?.trim();
      if (swishNumber) accountSnapshotForApi['swish_number'] = swishNumber;
      const displayName = account_snapshot.display_name?.trim();
      if (displayName) accountSnapshotForApi['display_name'] = displayName;
    }

    if (account_type === 'VippsAccount') {
      // Backend expects: vipps_number; map from phone_number/mobile
      const vippsNumber =
        account_snapshot.vipps_number?.trim() ||
        account_snapshot.phone_number?.trim() ||
        account_snapshot.mobile_number?.trim() ||
        customer_snapshot.mobile_number?.trim();
      if (vippsNumber) accountSnapshotForApi['vipps_number'] = vippsNumber;
      const displayName = account_snapshot.display_name?.trim();
      if (displayName) accountSnapshotForApi['display_name'] = displayName;
    }

    if (account_type === 'PaypalAccount') {
      // Ensure PayPal extras pass-through (account_id, verified)
      const accountId = account_snapshot.account_id?.trim();
      if (accountId) accountSnapshotForApi['account_id'] = accountId;
      if (typeof account_snapshot.verified === 'boolean') {
        accountSnapshotForApi['verified'] = account_snapshot.verified;
      }
    }

    if (account_type === 'BankAccount') {
      // Bank requires bank_name; pass-through if provided
      const bankName = account_snapshot.bank_name?.trim();
      if (bankName) accountSnapshotForApi['bank_name'] = bankName;
    }

    const payload: CreateOldTradeTransaction = {
      direction,
      currency,
      amount,
      rate_irt,
      happened_at,
      clearing_date,
      status,
      notes,
      accountable_type: account_type,
      account_type,
      account_snapshot: accountSnapshotForApi,
      customer_snapshot: cleanedCustomerSnapshot,
    };

    if (typeof account_id === 'number' && !Number.isNaN(account_id)) {
      payload.account_id = account_id;
      payload.accountable_id = account_id;
    }

    if (typeof customer_id === 'number' && !Number.isNaN(customer_id)) {
      payload.customer = customer_id;
    }

    try {
      await createMutation.mutateAsync(payload);
      toast.success('Old transaction created');
      queryClient.invalidateQueries({
        queryKey: [OLD_TRADE_TRANSACTIONS_KEY],
      });
      const resetValues = getInitialValues(timeZone);
      createForm.reset(resetValues);
      setTotalIRT('');
    } catch (error) {
      handleError<CreateOldTradeTransactionFormType>(error, {
        setError: createForm.setError,
      });
    }
  };

  const onInvalid = (
    errors: FieldErrors<CreateOldTradeTransactionFormType>,
  ) => {
    // Try to focus the first invalid field
    const getFirstErrorPath = (err: FieldErrors): string | undefined => {
      for (const key of Object.keys(err)) {
        const value: any = (err as any)[key];
        if (!value) continue;
        if (value?.message) return key;
        if (value && typeof value === 'object') {
          const nested = getFirstErrorPath(value as FieldErrors);
          if (nested) return `${key}.${nested}`;
        }
      }
      return undefined;
    };

    const firstPath = getFirstErrorPath(errors as FieldErrors);
    if (firstPath) {
      // @ts-expect-error: dynamic path is valid for setFocus
      createForm.setFocus(firstPath);
    }

    // Build a concise message preview
    const collectMessages = (
      errObj: FieldErrors,
      acc: Array<string> = [],
    ): Array<string> => {
      Object.values(errObj).forEach((v: any) => {
        if (!v) return;
        if (v.message) acc.push(String(v.message));
        if (v && typeof v === 'object') collectMessages(v as FieldErrors, acc);
      });
      return acc;
    };
    const messages = collectMessages(errors).filter(Boolean);
    const summary = messages.length
      ? messages.slice(0, 3).join(' • ')
      : 'Please review highlighted fields.';

    toast.error(`Form has validation errors. ${summary}`);
  };

  const onReset = () => {
    const resetValues = getInitialValues(timeZone);
    createForm.reset(resetValues);
    setTotalIRT('');
  };

  return {
    createForm,
    onAddSubmit,
    onInvalid,
    onReset,
    createMutation,
    currencyPrices,
    totalIRT,
  };
};

export default createViewModel;
