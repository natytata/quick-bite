"use client";

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Clock, ArrowRight } from 'lucide-react';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || 'Desconocido';

  return (
    <main className="w-full max-w-md mx-auto animate-in fade-in slide-in-from-bottom-8 duration-500">
      <div className="bg-white rounded-3xl shadow-lg p-10 flex flex-col items-center text-center relative overflow-hidden border border-gray-100">
        <div className="absolute top-0 left-0 w-full h-2 bg-accent"></div>
        
        <div className="w-24 h-24 rounded-full bg-primary-container flex items-center justify-center mb-8 animate-bounce">
          <CheckCircle2 size={48} className="text-primary" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Pedido recibido
        </h1>
        
        <div className="text-5xl font-extrabold text-primary mb-6 tracking-tight">
          {orderId}
        </div>
        
        <p className="text-gray-500 mb-8 px-4">
          Puedes seguir el avance sin depender de una notificación.
        </p>
        
        <div className="w-full bg-surface-dim rounded-2xl p-4 flex items-center justify-between mb-8 border border-gray-100">
          <div className="flex items-center gap-3">
            <Clock className="text-accent" />
            <span className="font-semibold text-gray-600">
              Tiempo estimado
            </span>
          </div>
          <div className="text-xl font-bold text-gray-900">
            15-20 min
          </div>
        </div>
        
        <Link 
          href={`/tracking/${orderId}`}
          className="w-full bg-accent text-white font-semibold rounded-full py-4 px-6 hover:scale-[1.02] hover:bg-accent-hover shadow-accent-glow hover:shadow-accent-glow-hover transition-all flex items-center justify-center gap-2"
        >
          Seguir estado
          <ArrowRight size={20} />
        </Link>
      </div>
    </main>
  );
}

export default function ConfirmationPage() {
  return (
    <div className="bg-background min-h-screen flex flex-col items-center justify-center p-6">
      <Suspense fallback={<div className="text-primary font-semibold">Cargando confirmación...</div>}>
        <ConfirmationContent />
      </Suspense>
    </div>
  );
}
