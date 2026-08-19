'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Users, Settings2, LogOut, X, Package, CalendarClock, FileStack, Share2, FileText, MessageCircle } from 'lucide-react';
import { useSidebar } from './sidebar-context';
import { useLicenseData } from '@/components/license-provider';

// CA has no /public/icons asset set (unlike dental/eye, whose nav icons are
// PNG paths from the Hub's module_catalog) — map by moduleId to a Lucide
// icon instead of trusting nav.icon as an image path here.
const MODULE_ICONS: Record<string, typeof Users> = {
  Clients: Users,
  Compliance: CalendarClock,
  Documents: FileStack,
  Social: Share2,
  Blog: FileText,
  Inquiries: MessageCircle,
};

// Social/Blog/Inquiries have no `nav` entry in the Hub's shared module_catalog
// yet — that field is global across every satellite, and dental/GY don't have
// these vendored into their own dashboards, so adding catalog nav there would
// surface a dead link for them. Supplying label/href locally here, gated on
// whether the module is actually active on this license, gets CA a working
// link without touching catalog data other apps also read.
const LOCAL_NAV: Record<string, { label: string; href: string }> = {
  Social: { label: 'Social Pipeline', href: '/dashboard/social' },
  Blog: { label: 'Blog Studio', href: '/dashboard/blog' },
  Inquiries: { label: 'WhatsApp Inquiries', href: '/dashboard/inquiries' },
};

export function Sidebar() {
  const pathname = usePathname();
  const { isCollapsed, isMobileOpen, toggleMobile } = useSidebar();
  const { navigation, config, modules } = useLicenseData();

  const hubNavIds = new Set(navigation.map((item: any) => item.moduleId));
  const localNav = Object.entries(LOCAL_NAV)
    .filter(([moduleId]) => modules?.includes(moduleId) && !hubNavIds.has(moduleId))
    .map(([moduleId, v]) => ({ moduleId, ...v }));
  const combinedNav = [...navigation, ...localNav];

  return (
    <>
      {isMobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={toggleMobile} />
      )}

      <aside
        className={`bg-white border-r border-gray-200 h-screen flex flex-col fixed left-0 top-0 z-50 transition-all duration-300 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } ${isCollapsed ? 'w-20' : 'w-64'}`}
      >
        <div className={`h-16 flex items-center border-b border-gray-200 overflow-hidden ${isCollapsed ? 'justify-center px-0' : 'px-6'}`}>
          {!isCollapsed && (
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-black text-sm tracking-tight text-navy-900 leading-none truncate max-w-[180px]">
                {config?.clinicName || 'Agrawal Mathur & Associates'}
              </span>
              <span className="text-[9px] font-bold text-vivid-pink tracking-widest uppercase mt-1">
                CA Practice Console
              </span>
            </div>
          )}
          {isMobileOpen && (
            <button onClick={toggleMobile} className="ml-auto p-1 md:hidden">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          )}
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto overflow-x-hidden">
          {combinedNav.length === 0 && !isCollapsed && (
            <p className="px-3 text-[11px] text-gray-400 leading-relaxed">
              No modules enabled on this license yet.
            </p>
          )}
          {combinedNav.map((item: any) => {
            const isActive = pathname === item.href;
            const Icon = MODULE_ICONS[item.moduleId] || Package;
            return (
              <Link
                key={item.moduleId}
                href={item.href}
                onClick={() => isMobileOpen && toggleMobile()}
                className={`flex items-center rounded-lg text-sm font-medium transition-all ${
                  isActive ? 'bg-vivid-pink/10 text-vivid-pink' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                } ${isCollapsed ? 'justify-center p-2.5' : 'px-3 py-2.5 gap-3'}`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {!isCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-gray-200 space-y-1">
          <Link
            href="/dashboard/settings"
            onClick={() => isMobileOpen && toggleMobile()}
            className={`flex items-center w-full rounded-lg text-sm font-medium transition-all ${
              pathname === '/dashboard/settings' ? 'bg-vivid-pink/10 text-vivid-pink' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            } ${isCollapsed ? 'justify-center p-2.5' : 'px-3 py-2.5 gap-3'}`}
          >
            <Settings2 className="w-5 h-5 shrink-0" />
            {!isCollapsed && <span>Settings</span>}
          </Link>
          <button className={`flex items-center w-full rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-all ${isCollapsed ? 'justify-center p-2.5' : 'px-3 py-2.5 gap-3'}`}>
            <LogOut className="w-5 h-5 shrink-0" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
