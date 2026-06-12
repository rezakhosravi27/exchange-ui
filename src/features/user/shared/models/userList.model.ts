import { mapUserAPIToUserModel } from './user.model';
import type { UserListResponseType } from '../types/userListResponse.type';

export const mapUserListResponseToUserListModel = (
  userListResponse: UserListResponseType,
) => {
  return {
    ...userListResponse,
    data: userListResponse.data.map((item) => mapUserAPIToUserModel(item)),
  };
};
