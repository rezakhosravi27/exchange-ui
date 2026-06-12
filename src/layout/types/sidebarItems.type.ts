import type { UserRole } from '@/shared/types/userRoles.type';

export type SidebarItem = {
  title: string;
  url?: string;
  icon?: React.ReactNode;
  roles?: Array<UserRole>;
  isActive?: boolean;
  items?: Array<SidebarItem>;
};
