import { mapVippsAccountAPIToModel } from './vippsAccount.model';
import type { VippsAccountListType } from '../types/vippsAccountList.type';
import type { VippsAccountListAPIType } from '../types/vippsAccountListAPI.type';

export const mapVippsAccountListAPIToModel = (
  apiList: VippsAccountListAPIType,
): VippsAccountListType => {
  return {
    ...apiList,
    data: apiList.data.map((item) => mapVippsAccountAPIToModel(item)),
  };
};

