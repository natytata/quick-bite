"use client";

import { useAuth } from '../../../hooks/useAuth';
import { useOrders } from '../../../hooks/useOrders';
import { useInventory } from '../../../hooks/useInventory';
import { StaffNav } from '../../../components/StaffNav';
import { Package, UtensilsCrossed, AlertTriangle, Info } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function StaffDashboardPage() {
  const { isAuthenticated, isLoaded: authLoaded } = useAuth();
  const { orders, isLoaded: ordersLoaded } = useOrders();
  const { products, isLoaded: inventoryLoaded } = useInventory();
  const router = useRouter();

  if (!authLoaded || !ordersLoaded || !inventoryLoaded) {
    return <div className="p-8 text-center">Cargando...</div>;
  }

  if (!isAuthenticated) {
    router.replace('/staff-login');
    return null;
  }

  const newOrders = orders.filter(o => o.status === 'new').length;
  const cookingOrders = orders.filter(o => o.status === 'cooking').length;
  const readyOrders = orders.filter(o => o.status === 'ready').length;
  const lowStock = products.filter(p => p.stock > 0 && p.stock <= 3).length;

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <StaffNav />
      <main className="flex-1 p-6 lg:p-10 hide-scrollbar overflow-y-auto">
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Panel General</h1>
            <div className="bg-primary/10 text-primary p-4 rounded-2xl flex items-start gap-4 border border-primary/20">
              <Info className="flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold mb-1">Notificaciones en pausa</h3>
                <p className="text-sm font-medium">El seguimiento en pantalla continúa activo para estudiantes.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard title="Pedidos nuevos" value={newOrders} icon={Package} color="text-primary" bg="bg-primary-container" border="border-purple-100" />
            <MetricCard title="En cocina" value={cookingOrders} icon={UtensilsCrossed} color="text-orange-500" bg="bg-orange-100" border="border-orange-100" />
            <MetricCard title="Listos para recoger" value={readyOrders} icon={Package} color="text-green-600" bg="bg-green-100" border="border-green-100" />
            <MetricCard title="Stock bajo" value={lowStock} icon={AlertTriangle} color="text-red-500" bg="bg-red-100" border="border-red-500" />
          </div>

        </div>
      </main>
    </div>
  );
}

function MetricCard({ title, value, icon: Icon, color, bg, border }: { title: string, value: number, icon: any, color: string, bg: string, border: string }) {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-card transition-all border flex flex-col gap-4 transition-all hover:shadow-card-hover ${border}`}>
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${bg} ${color}`}>
        <Icon size={24} />
      </div>
      <div>
        <div className="text-4xl font-extrabold text-gray-900 mb-1">{String(value).padStart(2, '0')}</div>
        <div className="font-semibold text-gray-500 text-sm">{title}</div>
      </div>
    </div>
  );
}
