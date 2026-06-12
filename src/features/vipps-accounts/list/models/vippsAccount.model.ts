import type { VippsAccountType } from '../types/vippsAccount.type';
import type { VippsAccountAPIType } from '../types/vippsAccountAPI.type';

export const mapVippsAccountAPIToModel = (
  api: VippsAccountAPIType,
): VippsAccountType => {
  return {
    id: api.id,
    created_by: api.created_by,
    customer_id: api.customer_id,
    customer_name: api.customer_name,
    account_holder: api.account_holder,
    phone_number: api.phone_number,
    country_name: api.country_name,
    is_active: api.is_active,
    created_at: api.created_at,
    updated_at: api.updated_at,
  };
};

