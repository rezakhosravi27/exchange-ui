import type { UserType } from '../types/user.type';
import type { UserAPIType } from '../types/userAPI.type';

export const mapUserAPIToUserModel = (user: UserAPIType): UserType => {
  return {
    id: user?.id,
    first_name: user?.first_name,
    last_name: user?.last_name,
    username: user?.username,
    mobile_number: user?.mobile_number,
    email: user?.email,
    national_code: user?.national_code,
    created_at: user?.created_at,
    updated_at: user?.updated_at,
    role: user?.role,
  };
};
