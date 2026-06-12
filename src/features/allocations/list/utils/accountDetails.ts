import { formatToLocalDate } from '@/shared/utils/date-format';
import type { z } from 'zod';
import type { tradeAllocationItemSchema } from '../schema/tradeAllocationItem.schema';

type AllocationItem = z.infer<typeof tradeAllocationItemSchema>;
type Accountable = AllocationItem['from_accountable'];

type AccountDisplayRow = {
  key: string;
  label: string;
  value: string;
};

const ACCOUNT_FIELD_LABELS: Record<string, string> = {
  account_holder: 'Holder',
  bank_name: 'Bank',
  country_name: 'Country',
  iban: 'IBAN',
  transit_number: 'Transit #',
  institution_number: 'Institution #',
  account_number: 'Account #',
  account_type: 'Type',
  bank_identifier_code: 'BIC',
  aba_number: 'ABA',
  card_number: 'Card',
  email: 'Email',
  phone_number: 'Phone Number',
  mobile_number: 'Mobile Number',
  id_number: 'ID Number',
  customer_name: 'Customer',
  receiving_bank: 'Receiving Bank',
  security_question: 'Security Question',
  security_answer: 'Security Answer',
  is_active: 'Status',
  created_at: 'Created At',
  updated_at: 'Updated At',
  qr_code_path: 'QR Code Path',
  zelle_alis: 'Alias',
  alias_type: 'Alias Type',
};

const DEFAULT_FIELD_ORDER = [
  'account_holder',
  'bank_name',
  'country_name',
  'iban',
  'account_number',
  'account_type',
  'bank_identifier_code',
  'aba_number',
  'card_number',
];

const ACCOUNT_FIELD_ORDER_BY_TYPE: Record<string, string[]> = {
  BankAccount: [
    'account_holder',
    'bank_name',
    'country_name',
    'iban',
    'transit_number',
    'institution_number',
    'account_number',
    'account_type',
    'bank_identifier_code',
    'aba_number',
    'card_number',
    'qr_code_path',
  ],
  EtransferAccount: [
    'account_holder',
    'email',
    'mobile_number',
    'id_number',
    'customer_name',
    'receiving_bank',
    'security_question',
    'security_answer',
    'is_active',
    'created_at',
    'updated_at',
  ],
  PaypalAccount: [
    'account_holder',
    'email',
    'customer_name',
    'is_active',
    'created_at',
    'updated_at',
  ],
  SwishAccount: [
    'account_holder',
    'phone_number',
    'mobile_number',
    'id_number',
    'customer_name',
    'is_active',
    'created_at',
    'updated_at',
  ],
  VippsAccount: [
    'account_holder',
    'phone_number',
    'country_name',
    'customer_name',
    'is_active',
    'created_at',
    'updated_at',
  ],
  ZelleAccount: [
    'account_holder',
    'zelle_alis',
    'alias_type',
    'customer_name',
    'is_active',
    'created_at',
    'updated_at',
  ],
};

const DATE_KEYS = new Set(['created_at', 'updated_at', 'verified_at', 'expires_at']);

const BOOLEAN_LABELS: Record<string, [string, string]> = {
  is_active: ['Active', 'Inactive'],
};

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const toTitleCase = (value: string) =>
  value
    .replace(/[_-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());

const formatLabel = (key: string) => ACCOUNT_FIELD_LABELS[key] ?? toTitleCase(key);

const formatValue = (key: string, value: unknown): string | undefined => {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }

  if (typeof value === 'boolean') {
    const [truthy, falsy] = BOOLEAN_LABELS[key] ?? ['Yes', 'No'];
    return value ? truthy : falsy;
  }

  if (typeof value === 'number') {
    return Number.isFinite(value) ? value.toString() : undefined;
  }

  if (typeof value === 'string') {
    if (DATE_KEYS.has(key)) {
      return formatToLocalDate(value);
    }
    return value;
  }

  return undefined;
};

export const formatAccountType = (type?: string | null) => {
  if (!type) return undefined;
  return type.replace(/([a-z])([A-Z])/g, '$1 $2');
};

export const getAccountDetails = (
  accountable?: Accountable | null,
): Record<string, unknown> | undefined => {
  if (!accountable) return undefined;

  const nestedAccount = (accountable as { account?: unknown }).account;
  if (isPlainObject(nestedAccount)) {
    return nestedAccount;
  }

  if (isPlainObject(accountable)) {
    return accountable;
  }

  return undefined;
};

export const buildAccountDisplayRows = (
  accountable?: Accountable | null,
): AccountDisplayRow[] => {
  const account = getAccountDetails(accountable);
  if (!account) return [];

  const type = accountable?.type ?? 'default';
  const predefinedOrder = ACCOUNT_FIELD_ORDER_BY_TYPE[type] ?? DEFAULT_FIELD_ORDER;
  const rows: AccountDisplayRow[] = [];
  const seen = new Set<string>();

  const pushField = (key: string) => {
    if (seen.has(key)) return;
    const formattedValue = formatValue(key, account[key]);
    if (!formattedValue) return;

    rows.push({
      key,
      label: formatLabel(key),
      value: formattedValue,
    });
    seen.add(key);
  };

  predefinedOrder.forEach(pushField);

  Object.keys(account)
    .sort()
    .forEach((key) => {
      if (seen.has(key)) return;
      pushField(key);
    });

  return rows;
};

