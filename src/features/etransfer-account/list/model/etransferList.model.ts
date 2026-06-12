import { mapEtransferAPIToEtransferModel } from './etransfer.model';
import type { EtransferListAPIType } from '../types/etransferListAPI.type';
import type { EtransferListType } from '../types/etransferList.type';

export const mapEtransferListAPIToEtransferListModel = (
  etransferListAPIResponse: EtransferListAPIType,
): EtransferListType => ({
  ...etransferListAPIResponse,
  data: etransferListAPIResponse.data.map(mapEtransferAPIToEtransferModel),
  pagination: etransferListAPIResponse.pagination,
});
