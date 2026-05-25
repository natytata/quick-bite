"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, Package, LogOut, Store } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export function StaffNav() {
  const pathname = usePathname();
  const { logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', href: '/staff/dashboard', icon: LayoutDashboard },
    { name: 'Pedidos', href: '/staff/orders', icon: FileText },
    { name: 'Inventario', href: '/staff/inventory', icon: Package }
  ];

  return (
    <nav className="w-full md:w-64 bg-white border-r border-purple-50 h-auto md:h-screen flex flex-col pt-6 md:sticky top-0 z-20 shadow-sm md:shadow-none shrink-0 flex-none">
      <div className="px-6 mb-8 text-xl font-bold text-primary">Admin QBU</div>
      
      <div className="flex flex-row md:flex-col gap-2 px-4 flex-1 overflow-x-auto md:overflow-visible pb-4 md:pb-0 hide-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-full font-semibold whitespace-nowrap transition-all ${isActive ? 'bg-primary-container text-primary shadow-sm' : 'text-gray-500 hover:bg-surface-dim'}`}
            >
              <Icon size={20} />
              {item.name}
            </Link>
          );
        })}
        
        <div className="md:mt-4">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-full font-semibold whitespace-nowrap transition-all bg-rose-50 text-rose-700 hover:bg-rose-100 hover:shadow-primary-glow"
          >
            <Store size={20} />
            Ver Tienda
          </Link>
        </div>
      </div>
      
      <div className="p-4 border-t border-rose-50 hidden md:block">
        <button 
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-full text-red-500 hover:bg-red-50 font-semibold transition-colors"
        >
          <LogOut size={20} />
          Cerrar sesión
        </button>
      </div>
    </nav>
  );
}
