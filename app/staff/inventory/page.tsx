"use client";

import { useAuth } from '../../../hooks/useAuth';
import { useInventory } from '../../../hooks/useInventory';
import { StaffNav } from '../../../components/StaffNav';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle2, XCircle, Plus, Minus } from 'lucide-react';
import Image from 'next/image';

export default function StaffInventoryPage() {
  const { isAuthenticated, isLoaded: authLoaded } = useAuth();
  const { products, updateStock, isLoaded: inventoryLoaded } = useInventory();
  const router = useRouter();

  if (!authLoaded || !inventoryLoaded) return <div className="p-8 text-center">Cargando...</div>;
  if (!isAuthenticated) {
    router.replace('/staff-login');
    return null;
  }

  const handleStockChange = (id: string, delta: number) => {
    const product = products.find(p => p.id === id);
    if (product) {
       updateStock(id, Math.max(0, product.stock + delta));
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <StaffNav />
      <main className="flex-1 p-6 lg:p-10 hide-scrollbar overflow-y-auto">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Control de Inventario</h1>
              <p className="text-gray-500 mt-2 font-medium">Gestiona las existencias y disponibilidad del catálogo en tiempo real.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-primary-glow transition-all border border-purple-50 overflow-hidden">
            
            <div className="hidden md:grid grid-cols-[80px_2fr_1fr_1.5fr] gap-4 px-6 py-4 border-b border-rose-50 text-gray-500 font-bold text-xs uppercase tracking-wider bg-gray-50">
              <div>Imagen</div>
              <div>Producto</div>
              <div>Estado</div>
              <div className="text-right pr-4">Stock Disponible</div>
            </div>

            <div className="flex flex-col divide-y divide-rose-50">
              {products.map(product => {
                let statusBadge;
                let bgClass = "";
                if (product.stock === 0) {
                  statusBadge = <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1"><XCircle size={14}/> Sin unidades</span>;
                  bgClass = "opacity-70 bg-red-50/30";
                } else if (product.stock <= 3) {
                  statusBadge = <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1"><AlertCircle size={14}/> Stock bajo</span>;
                  bgClass = "bg-orange-50/30";
                } else {
                  statusBadge = <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1"><CheckCircle2 size={14}/> Disponible</span>;
                }

                return (
                  <div key={product.id} className={`p-4 md:px-6 flex flex-col md:grid md:grid-cols-[80px_2fr_1fr_1.5fr] gap-4 items-center transition-colors hover:bg-rose-50/50 ${bgClass}`}>
                    
                    <div className="w-16 h-16 rounded-xl overflow-hidden relative flex-shrink-0 bg-surface-dim">
                      <Image src={product.image} alt={product.name} fill unoptimized className="object-cover" referrerPolicy="no-referrer" />
                    </div>
                    
                    <div className="text-center md:text-left w-full">
                      <h4 className="font-bold text-lg text-gray-900">{product.name}</h4>
                      <p className="text-sm font-medium text-gray-500">{product.category} • {product.price.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}</p>
                    </div>
                    
                    <div className="w-full flex justify-center md:justify-start">
                      {statusBadge}
                    </div>
                    
                    <div className="w-full flex justify-center md:justify-end items-center gap-3">
                      <button 
                        onClick={() => handleStockChange(product.id, -1)}
                        className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
                      >
                        <Minus size={18} />
                      </button>
                      
                      <div className="w-16 text-center font-bold text-lg text-gray-900 border border-gray-100 rounded-lg py-1 bg-white">
                        {product.stock}
                      </div>

                      <button 
                        onClick={() => handleStockChange(product.id, 1)}
                        className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
                      >
                        <Plus size={18} />
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
            
          </div>
          
        </div>
      </main>
    </div>
  );
}
