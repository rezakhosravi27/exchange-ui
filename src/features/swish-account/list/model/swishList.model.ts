import { mapSwishAPIToSwishModel } from './swish.model';
import type { SwishListAPIType } from '../types/swishListAPI.type';
import type { SwishListType } from '../types/swishList.type';

export const mapSwishListAPIToSwishListModel = (
  swishListAPIResponse: SwishListAPIType,
): SwishListType => ({
  ...swishListAPIResponse,
  data: swishListAPIResponse.data.map(mapSwishAPIToSwishModel),
  pagination: swishListAPIResponse.pagination,
});
