import * as React from 'react';
import { Link } from '@tanstack/react-router';
import {
  BadgeCent,
  ClipboardList,
  FileText,
  Gauge,
  Layers,
  LayoutDashboard,
  UserSearch,
  Users,
  WalletCards,
} from 'lucide-react';
import CollapsibleItem from './components/CollapsibleItem';
import { NavUser } from './nav-user';
import type { SidebarItem } from './types/sidebarItems.type';
import type { UserType } from '@/shared/types/user.type';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import { useAuth } from '@/context/auth';
import { UserRole } from '@/shared/types/userRoles.type';

// This is sample data.
const items: Array<SidebarItem> = [
  {
    title: 'Dashboard',
    url: '/home',
    roles: [UserRole.owner, UserRole.operator],
    icon: <LayoutDashboard />,
  },
  {
    title: 'Currency Prices',
    url: '/currency-prices',
    roles: [UserRole.owner, UserRole.operator, UserRole.accountant],
    icon: <LayoutDashboard />,
  },
  {
    title: 'Allocations',
    url: '/allocations',
    roles: [UserRole.owner, UserRole.operator, UserRole.accountant],
    icon: <Layers />,
  },
  {
    title: 'Capacity',
    url: '/capacity',
    roles: [UserRole.owner, UserRole.operator, UserRole.accountant],
    icon: <Gauge />,
  },
  {
    title: 'Transactions',
    url: '/transactions',
    roles: [UserRole.owner, UserRole.operator, UserRole.accountant],
    icon: <LayoutDashboard />,
  },
  {
    title: 'Old Transactions',
    url: '/old-transactions',
    roles: [UserRole.owner, UserRole.operator, UserRole.accountant],
    icon: <LayoutDashboard />,
  },
  {
    title: 'Customers',
    url: '/customers',
    roles: [UserRole.owner, UserRole.operator],
    icon: <UserSearch />,
  },
  {
    title: 'Users',
    roles: [UserRole.owner],
    icon: <Users />,
    items: [
      { title: 'Users', url: '/users' },
      { title: 'Deleted Users', url: '/users/deleted-users' },
    ],
  },
  {
    title: 'Accounts',
    icon: <WalletCards />,
    items: [
      {
        title: 'Vipps',
        url: '/accounts/vipps',
      },
      {
        title: 'Paypal',
        url: '/accounts/paypals',
      },
      {
        title: 'Zelle',
        url: '/accounts/zelle',
      },
      {
        title: 'Bank',
        url: '/accounts/bank',
      },
      {
        title: 'Swish',
        url: '/accounts/swish',
      },
      {
        title: 'E-Transfer',
        url: '/accounts/e-transfer',
      },
    ],
    roles: [UserRole.owner, UserRole.operator],
  },
  {
    title: 'Activity Log',
    url: '/activity-logs',
    roles: [UserRole.owner],
    icon: <ClipboardList />,
  },
  {
    title: 'Reports',
    url: '/reports',
    roles: [UserRole.owner, UserRole.accountant],
    icon: <FileText />,
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  // const location = useLocation();
  const auth = useAuth();
  const { isMobile, setOpenMobile } = useSidebar();

  const userRoles: UserType['role'] | undefined = auth?.user?.role;
  const filteredMenu = items.filter((item) =>
    item.roles?.some((role) => userRoles?.includes(role)),
  );

  // Helper to check if a child item is active
  // const isActive = (url?: string) => url && location.pathname === url;

  // Helper to check if any child of a parent is active
  // const isGroupActive = (items?: Array<SidebarItem>) =>
  //   items?.some((child) => isActive(child.url));

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenuItem className="mb-4">
              <SidebarMenuButton size="lg">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <BadgeCent className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Sufi Exchange</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenu>
              {filteredMenu?.map((item) => {
                if (item.items && item.items.length > 0) {
                  return <CollapsibleItem key={item.title} item={item} />;
                }

                return (
                  <SidebarMenuItem key={item.title} className="cursor-pointer">
                    <Link
                      to={item.url ?? '#'}
                      onClick={() => {
                        if (isMobile) setOpenMobile(false);
                      }}
                    >
                      <SidebarMenuButton tooltip={item.title}>
                        {item.icon}
                        {item.title}
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
