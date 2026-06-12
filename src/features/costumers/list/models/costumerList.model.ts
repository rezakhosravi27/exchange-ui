import { mapCostumerAPIToCostumerModel } from './costumer.model';
import type { CostumerListAPIType } from '../types/costumerListAPI.type';
import type { CostumerListType } from '../types/costumerList.type';

export const mapCostumerListAPIToCostumerListModel = (
  costumerListAPI: CostumerListAPIType,
): CostumerListType => {
  return {
    ...costumerListAPI,
    data: costumerListAPI.data.map((item) =>
      mapCostumerAPIToCostumerModel(item),
    ),
  };
};
