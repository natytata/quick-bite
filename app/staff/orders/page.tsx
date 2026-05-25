"use client";

import { useAuth } from '../../../hooks/useAuth';
import { useOrders } from '../../../hooks/useOrders';
import { useInventory } from '../../../hooks/useInventory';
import { StaffNav } from '../../../components/StaffNav';
import { useRouter } from 'next/navigation';
import { Clock, ChefHat, Check, CheckCircle2, Trash2 } from 'lucide-react';
import { Order, OrderStatus } from '../../../types';

export default function StaffOrdersPage() {
  const { isAuthenticated, isLoaded: authLoaded } = useAuth();
  const { orders, isLoaded: ordersLoaded, updateOrderStatus, deleteOrder } = useOrders();
  const { products, updateStock, isLoaded: inventoryLoaded } = useInventory();
  const router = useRouter();

  if (!authLoaded || !ordersLoaded || !inventoryLoaded) return <div className="p-8 text-center">Cargando...</div>;
  if (!isAuthenticated) {
    router.replace('/staff-login');
    return null;
  }

  const handleStatusChange = (order: Order, newStatus: OrderStatus) => {
    updateOrderStatus(order.id, newStatus);
    
    if (newStatus === 'completed') {
      order.items.forEach(item => {
        const product = products.find(p => p.id === item.productId);
        if (product) {
          const newStock = Math.max(0, product.stock - item.quantity);
          updateStock(product.id, newStock);
        }
      });
    }
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch(status) {
      case 'new': return <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1"><Clock size={12}/> Pendiente</span>;
      case 'cooking': return <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1"><ChefHat size={12}/> Preparando</span>;
      case 'ready': return <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1"><Check size={12}/> Listo p/ Retiro</span>;
      case 'completed': return <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1"><CheckCircle2 size={12}/> Entregado</span>;
    }
  };

  const activeOrders = [...orders].reverse();

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <StaffNav />
      <main className="flex-1 p-6 lg:p-10 hide-scrollbar overflow-y-auto">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Gestión de Pedidos</h1>
            <p className="text-gray-500 mt-2 font-medium">Monitoreo en tiempo real de órdenes entrantes con auto-recarga.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {activeOrders.map(order => (
              <div key={order.id} className="bg-white rounded-2xl p-6 shadow-primary-glow transition-all border border-purple-50 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-xl text-gray-900">#{order.displayCode}</h3>
                    <p className="text-sm font-medium text-gray-500 mt-1 flex items-center gap-1">
                      <Clock size={14} /> {new Date(order.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                  {getStatusBadge(order.status)}
                </div>

                <div className="bg-surface-dim rounded-xl p-4 flex-1">
                  <ul className="flex flex-col gap-2">
                    {order.items.map((item, idx) => (
                      <li key={idx} className={`flex justify-between items-center text-sm font-semibold ${order.status === 'completed' || order.status === 'ready' ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                        <span>{item.quantity}x {item.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-between items-center px-1 font-bold text-gray-800">
                  <span>Total</span>
                  <span>{order.total.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}</span>
                </div>

                <div className="flex flex-col gap-2 mt-2">
                  {order.status === 'new' && (
                    <button onClick={() => handleStatusChange(order, 'cooking')} className="w-full bg-primary text-white font-semibold py-3 rounded-full hover:bg-primary-hover transition-colors shadow-primary-glow hover:shadow-primary-glow-hover">
                      Pasar a cocina
                    </button>
                  )}
                  {order.status === 'cooking' && (
                    <button onClick={() => handleStatusChange(order, 'ready')} className="w-full bg-orange-500 text-white font-semibold py-3 rounded-full hover:bg-orange-600 transition-colors shadow-primary-glow hover:shadow-primary-glow-hover">
                      Marcar como listo
                    </button>
                  )}
                  {order.status === 'ready' && (
                    <button onClick={() => handleStatusChange(order, 'completed')} className="w-full bg-green-500 text-white font-semibold py-3 rounded-full hover:bg-green-600 transition-colors shadow-primary-glow hover:shadow-primary-glow-hover">
                      Confirmar entrega
                    </button>
                  )}
                  {order.status === 'completed' && (
                    <div className="flex flex-col gap-2">
                      <div className="w-full bg-gray-100 text-gray-500 font-semibold py-3 rounded-full text-center">
                        Finalizado
                      </div>
                      <button onClick={() => deleteOrder(order.id)} className="w-full bg-red-50 text-red-600 font-semibold py-2 rounded-full hover:bg-red-100 transition-colors shadow-primary-glow hover:shadow-primary-glow-hover flex justify-center items-center gap-2 text-sm border border-red-100">
                        <Trash2 size={16} /> Eliminar y quitar
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {activeOrders.length === 0 && (
              <div className="col-span-full py-12 text-center text-gray-500 font-medium bg-white rounded-2xl border border-dashed border-gray-300">
                No hay pedidos en el sistema.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
