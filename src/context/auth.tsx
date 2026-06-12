// src/context/AuthContext.tsx
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import type { UserType } from '@/shared/types/user.type';
import type { ReactNode } from 'react';
import type { LoginResponseType } from '@/features/login/types/loginResponse.type';
import { STORAGE_KEYS } from '@/shared/constants/storageKeys';
import { sleep } from '@/shared/utils/sleep';

export interface AuthContextType {
  user: UserType | null;
  isAuthenticated: boolean;
  login: (data: LoginResponseType) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const isAuthenticated = !!user;

  useEffect(() => {
    const storeToken = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    const storedUser = localStorage.getItem(STORAGE_KEYS.USER);

    if (storeToken && storedUser) {
      const parsedUser: UserType = JSON.parse(storedUser);
      setUser(parsedUser);
    } else {
      setUser(null);
    }

    setIsLoading(false);
  }, []);

  const handleSetLocalStorage = (data: LoginResponseType) => {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, data.access_token);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data));
  };

  const handleRemoveLocalStorage = () => {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
  };

  const logout = useCallback(async () => {
    await sleep(250);

    setUser(null);
    handleRemoveLocalStorage();
  }, []);

  const login = useCallback(async (data: LoginResponseType) => {
    await sleep(500);

    setUser(data);
    handleSetLocalStorage(data);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
