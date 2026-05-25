"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useOrders } from '../../../hooks/useOrders';
import { ArrowLeft, CheckCircle2, Flame, RefreshCcw, Coffee, PackageCheck, Info } from 'lucide-react';
import Link from 'next/link';
import { OrderStatus } from '../../../types';

export default function TrackingPage() {
  const params = useParams();
  const orderId = params.orderId as string;
  const { orders, isLoaded } = useOrders();
  const router = useRouter();

  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    if (!isLoaded) return;
    const currentOrder = orders.find(o => o.id === orderId);
    setOrder(currentOrder);
  }, [orders, isLoaded, orderId]);

  if (!isLoaded) return <div className="p-8 text-center">Cargando...</div>;
  if (!order) {
    return (
      <div className="p-12 text-center flex flex-col gap-6 items-center mt-20 max-w-md mx-auto">
        <PackageCheck size={80} className="text-primary/40" />
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Pedido Eliminado</h2>
        <p className="text-gray-500 font-medium text-lg">Tu pedido ha sido finalizado y retirado del sistema por el personal.</p>
        <Link href="/" className="mt-4 bg-accent text-white px-8 py-3 rounded-full font-semibold hover:bg-accent-hover shadow-accent-glow hover:shadow-accent-glow-hover hover:scale-[1.02] transition-transform">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const statusProgress: Record<OrderStatus, number> = {
    'new': 0,
    'cooking': 1,
    'ready': 2,
    'completed': 3
  };

  const currentStep = statusProgress[order.status as OrderStatus];

  const steps = [
    { label: 'Pedido enviado', icon: RefreshCcw, desc: 'Tu pedido fue recibido y está en fila.' },
    { label: 'En cocina', icon: Flame, desc: 'Estamos preparando tu deliciosa orden.' },
    { label: 'Listo para recoger', icon: Coffee, desc: '¡Tu pedido ya está listo! Pasa por él.' },
    { label: 'Finalizado', icon: PackageCheck, desc: '¡Gracias por elegirnos! Que lo disfrutes.' }
  ];

  return (
    <div className="min-h-screen bg-background pb-16 flex flex-col items-center">
      <header className="w-full bg-surface sticky top-0 z-20 px-6 py-4 flex items-center shadow-card hover:shadow-card-hover max-w-3xl rounded-b-2xl border-b border-gray-100">
        <button onClick={() => router.push('/')} className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors">
          <ArrowLeft size={20} />
          <span className="font-semibold text-sm">Menú Principal</span>
        </button>
        <h1 className="text-xl font-bold text-gray-900 absolute left-1/2 -translate-x-1/2">Estado</h1>
      </header>

      <main className="w-full max-w-3xl px-6 py-8 flex flex-col gap-8">
        <div className="text-center flex flex-col gap-2 mb-4">
          <h1 className="text-5xl font-extrabold text-primary tracking-tight">#{order.displayCode}</h1>
          <p className="text-lg text-gray-600 font-medium mt-2">{steps[currentStep].desc}</p>
        </div>

        <section className="bg-white rounded-3xl p-6 md:p-10 shadow-card hover:shadow-card-hover border border-gray-100">
          <div className="relative flex flex-col gap-10">
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gray-100"></div>
            <div 
              className="absolute left-6 top-6 w-0.5 bg-accent transition-all duration-700 ease-in-out"
              style={{ height: `${(currentStep / (steps.length - 1)) * 100}%` }}
            ></div>

            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === currentStep;
              const isPast = index < currentStep;
              
              let bg = "bg-surface-dim";
              let text = "text-gray-400";
              let border = "border-transparent";

              if (isActive) {
                bg = "bg-accent-container text-accent shadow-md scale-110";
                text = "text-accent";
                border = "border-white border-4";
              } else if (isPast) {
                bg = "bg-primary text-white shadow-primary-glow hover:shadow-primary-glow-hover";
                text = "text-gray-900";
              }

              return (
                <div key={index} className={`flex items-center gap-6 relative z-10 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-2' : (isPast ? 'opacity-100' : 'opacity-50')}`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all ${bg} ${border}`}>
                    {isPast ? <CheckCircle2 className="text-white" size={24} /> : <Icon size={24} />}
                  </div>
                  <div className="flex flex-col">
                    <span className={`font-bold text-lg transition-colors ${text}`}>{step.label}</span>
                    {isActive && <span className="text-sm font-semibold text-accent/70 uppercase tracking-wider mt-0.5">Fase actual</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="bg-accent/5 rounded-2xl p-6 flex gap-4 text-left border border-accent/10">
          <Info className="text-accent shrink-0" />
          <p className="text-sm text-gray-700 font-medium">
            Si tus notificaciones están pausadas, esta pantalla se actualizará automáticamente. Puedes regresar a esta pantalla desde el catálogo usando el botón superior.
          </p>
        </div>
      </main>
    </div>
  );
}
