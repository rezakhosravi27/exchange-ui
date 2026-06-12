import type { LoginType } from '../types/login.type';
import type { LoginRequestType } from '../types/loginAPI.type';

export const mapLoginModelToLoginRequest = (
  loginModel: LoginType,
): LoginRequestType => {
  return {
    username: loginModel.username,
    password: loginModel.password,
  };
};
