import type { ACCOUNTABLE_TYPES } from '../constants/AccountableTypes';

export const ACCOUNTABLE_LABELS: Record<
  (typeof ACCOUNTABLE_TYPES)[number],
  string
> = {
  PaypalAccount: 'PayPal Account',
  BankAccount: 'Bank Account',
  SwishAccount: 'Swish Account',
  VippsAccount: 'Vipps Account',
  ZelleAccount: 'Zelle Account',
  EtransferAccount: 'E-Transfer Account',
};
