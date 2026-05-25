"use client";

import Link from 'next/link';
import { useInventory } from '../hooks/useInventory';
import { useCart } from '../hooks/useCart';
import { useOrders } from '../hooks/useOrders';
import { ProductCard } from '../components/ProductCard';
import { ShoppingBag, User, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const { products, isLoaded: inventoryLoaded } = useInventory();
  const { cart, addItem, total, isLoaded: cartLoaded } = useCart();
  const { orders, isLoaded: ordersLoaded } = useOrders();

  const [currentOrderId, setCurrentOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (!ordersLoaded) return;
    const orderId = localStorage.getItem('qbu_current_order');
    if (orderId) {
      // Check if it still exists in the system
      const exists = orders.find(o => o.id === orderId);
      if (exists) {
        setCurrentOrderId(orderId);
      } else {
        localStorage.removeItem('qbu_current_order');
        setCurrentOrderId(null);
      }
    }
  }, [orders, ordersLoaded]);

  if (!inventoryLoaded || !cartLoaded || !ordersLoaded) return <div className="p-8 text-center">Cargando...</div>;

  const availableProducts = products.filter(p => p.stock > 0);
  const pendingOrdersCount = orders.filter(o => o.status !== 'completed').length;
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen pb-24">
      <header className="bg-surface/90 backdrop-blur-md sticky top-0 z-50 shadow-sm transition-all border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-black text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Quick-Bite University</div>
          <Link href="/staff-login" className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-primary/20 text-primary hover:bg-primary-container transition-all text-sm font-bold shadow-sm">
            <User size={16} strokeWidth={2.5} />
            Acceso personal
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {currentOrderId && (
          <Link href={`/tracking/${currentOrderId}`} className="mb-12 flex items-center justify-between bg-white border border-primary/20 text-primary p-6 rounded-[2rem] shadow-card hover:shadow-card-hover transition-colors group">
            <div className="flex flex-col">
              <span className="font-extrabold text-xl text-gray-800">Tienes un pedido en curso</span>
              <span className="text-sm font-bold text-gray-500 mt-1">Haz clic aquí para ver su estado actual</span>
            </div>
            <div className="bg-primary-container text-primary p-3 rounded-full group-hover:scale-110 transition-transform">
              <ArrowRight strokeWidth={3} />
            </div>
          </Link>
        )}

        <section className="text-center py-12 md:py-20 px-4 max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 bg-white px-5 py-2.5 rounded-full shadow-sm text-primary text-sm font-bold tracking-wide mb-6 border border-primary/10">
             Descubre nuestros sabores pastel
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight leading-tight mb-6">
            Antojos Dulces <br/>
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">al instante</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-16 font-medium">
            Elige tus dulces y bebidas favoritas, completa tu pedido y recoge sin hacer tediosas filas.
          </p>
          
          {pendingOrdersCount > 0 && (
            <div className="bg-white p-6 rounded-[2rem] shadow-card border border-primary/10 flex flex-col md:flex-row items-center gap-6 animate-in fade-in slide-in-from-bottom-4 mb-4">
              <div className="bg-accent-container text-accent p-4 rounded-full shadow-inner">
                <ShoppingBag size={32} />
              </div>
              <div className="text-center md:text-left">
                <div className="text-4xl font-black text-accent">{pendingOrdersCount}</div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mt-1">Pedidos en espera</p>
              </div>
            </div>
          )}
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Menú disponible</h2>
          {availableProducts.length === 0 ? (
            <p className="text-gray-500 text-lg border-2 border-dashed rounded-2xl p-12 text-center">No hay productos disponibles en este momento.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20 pt-16">
              {availableProducts.map(product => (
                <ProductCard key={product.id} product={product} onAdd={addItem} />
              ))}
            </div>
          )}
        </section>
      </main>

      {cartItemCount > 0 && (
        <div className="fixed bottom-6 left-0 w-full z-50 px-6 flex justify-center animate-in slide-in-from-bottom-8 duration-300">
          <div className="bg-gray-900 text-white rounded-full shadow-xl w-full max-w-md p-3 flex items-center justify-between border border-gray-800">
            <div className="flex items-center gap-4 pl-3">
              <div className="bg-accent text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                {cartItemCount}
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-400">Total</span>
                <span className="text-base font-bold">{total.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}</span>
              </div>
            </div>
            <Link href="/cart" className="bg-accent text-white font-semibold px-6 py-2 rounded-full hover:bg-accent-hover transition-colors shadow-accent-glow hover:shadow-accent-glow-hover">
              Revisar pedido
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
