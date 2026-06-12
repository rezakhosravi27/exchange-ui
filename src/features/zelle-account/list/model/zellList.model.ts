import { mapZelleAPIToZelleModel } from './zelle.model';
import type { ZelleListAPIType } from '../types/zelleListAPI.type';
import type { ZelleListType } from '../types/zelleList.type';

export const mapZelleListAPIToZelleListModel = (
  zelleListAPIResponse: ZelleListAPIType,
): ZelleListType => ({
  ...zelleListAPIResponse,
  data: zelleListAPIResponse.data.map(mapZelleAPIToZelleModel),
  pagination: zelleListAPIResponse.pagination,
});
