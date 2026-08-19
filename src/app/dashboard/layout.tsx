'use client';

import { Menu } from 'lucide-react';
import { Sidebar } from '@/components/dashboard/sidebar';
import { SidebarProvider, useSidebar } from '@/components/dashboard/sidebar-context';

function DashboardShell({ children }: { children: React.ReactNode }) {
  const { isCollapsed, toggleMobile } = useSidebar();

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      <Sidebar />
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${isCollapsed ? 'md:ml-20' : 'md:ml-64'}`}>
        <div className="h-14 flex items-center px-4 border-b border-gray-200 bg-white md:hidden">
          <button onClick={toggleMobile} className="p-2 -ml-2">
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <DashboardShell>{children}</DashboardShell>
    </SidebarProvider>
  );
}
