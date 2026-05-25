"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '../../hooks/useCart';
import { useOrders } from '../../hooks/useOrders';
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { cart, isLoaded, addItem, removeItem, clearCart, total } = useCart();
  const { addOrder } = useOrders();
  const router = useRouter();

  if (!isLoaded) return <div className="p-8 text-center">Cargando...</div>;

  const handleConfirm = () => {
    const newOrderId = `QBU-${Math.floor(1000 + Math.random() * 9000)}`;
    
    addOrder({
      id: newOrderId,
      displayCode: newOrderId,
      items: cart,
      total: total,
      status: 'new',
      createdAt: Date.now(),
      estimatedTime: '15-20 min'
    });
    
    clearCart();
    
    // Save as current order for easy re-entry
    localStorage.setItem('qbu_current_order', newOrderId);
    
    router.push(`/confirmation?orderId=${newOrderId}`);
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="bg-surface sticky top-0 z-20 px-6 py-4 flex items-center shadow-card transition-all">
        <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors">
          <ArrowLeft size={20} />
          <span className="font-semibold text-sm">Volver al menú</span>
        </Link>
        <h1 className="text-xl font-bold text-gray-900 absolute left-1/2 -translate-x-1/2">Tu Carrito</h1>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8 flex flex-col gap-8">
        {cart.length === 0 ? (
          <div className="text-center py-16 bg-surface rounded-2xl shadow-card border border-gray-100">
            <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-bold text-gray-700 mb-2">Tu carrito está vacío</h2>
            <Link href="/" className="inline-block mt-4 bg-accent text-white px-8 py-3 rounded-full font-semibold hover:bg-accent-hover transition-colors shadow-accent-glow hover:shadow-accent-glow-hover">
              Explorar menú
            </Link>
          </div>
        ) : (
          <>
            <section className="flex flex-col gap-4">
              {cart.map(item => (
                <article key={item.productId} className="bg-white rounded-2xl p-4 shadow-card hover:shadow-card-hover flex items-center gap-4 border border-gray-100 transition-all">
                  <div className="w-20 h-20 rounded-xl bg-surface-dim overflow-hidden relative flex-shrink-0">
                    <Image src={item.image} alt={item.name} fill unoptimized className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h2 className="font-semibold text-gray-800 line-clamp-1">{item.name}</h2>
                    <div className="font-bold text-primary mt-1">{item.price.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}</div>
                  </div>
                  <div className="flex items-center gap-3 bg-surface-dim rounded-full px-2 py-1">
                    <button 
                      onClick={() => removeItem(item.productId)}
                      className="w-8 h-8 flex items-center justify-center rounded-full text-gray-600 hover:bg-white transition-colors hover:shadow-card"
                    >
                      {item.quantity === 1 ? <Trash2 size={16} className="text-red-400" /> : <Minus size={16} />}
                    </button>
                    <span className="font-semibold text-gray-800 w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => addItem(item)}
                      className="w-8 h-8 flex items-center justify-center rounded-full text-accent hover:bg-white transition-colors hover:shadow-card"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <section className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all border border-gray-100 flex flex-col gap-4">
              <div className="flex justify-between items-center text-gray-600">
                <span className="font-medium">Subtotal</span>
                <span>{total.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}</span>
              </div>
              <hr className="border-gray-100" />
              <div className="flex justify-between items-end">
                <span className="text-lg font-semibold text-gray-800">Total</span>
                <span className="text-3xl font-extrabold text-gray-900">{total.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}</span>
              </div>
            </section>
          </>
        )}
      </main>

      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full flex justify-center z-50 bg-white border-t border-gray-100 p-6 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
          <button 
            onClick={handleConfirm}
            className="w-full max-w-3xl bg-accent text-white font-semibold py-4 rounded-full hover:bg-accent-hover hover:scale-[1.01] transition-all flex justify-center items-center gap-2 shadow-accent-glow hover:shadow-accent-glow-hover"
          >
            Confirmar pedido
          </button>
        </div>
      )}
    </div>
  );
}
