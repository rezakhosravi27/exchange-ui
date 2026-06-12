import type { CostumerType } from '../types/costumer.type';
import type { CostumerAPIType } from '../types/costumerAPI.type';

export const mapCostumerAPIToCostumerModel = (
  costumerAPI: CostumerAPIType,
): CostumerType => {
  return {
    id: costumerAPI.id,
    first_name: costumerAPI.first_name,
    last_name: costumerAPI.last_name,
    email: costumerAPI.email,
    mobile_number: costumerAPI.mobile_number,
    id_type: costumerAPI.id_type,
    id_number: costumerAPI.id_number,
    id_expiry_date: costumerAPI.id_expiry_date,
    country_of_issue: costumerAPI.country_of_issue,
    province_of_issue: costumerAPI.province_of_issue,
    birth_date: costumerAPI.birth_date,
    address: costumerAPI.address,
    postal_code: costumerAPI.postal_code,
    bank_accounts: costumerAPI.bank_accounts,
    paypal_accounts: costumerAPI.paypal_accounts,
    swish_accounts: costumerAPI.swish_accounts,
    vipps_accounts: costumerAPI.vipps_accounts,
    zelle_accounts: costumerAPI.zelle_accounts,
    created_at: costumerAPI.created_at,
    updated_at: costumerAPI.updated_at,
  };
};
