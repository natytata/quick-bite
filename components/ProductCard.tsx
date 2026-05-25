"use client";

import Image from 'next/image';
import { Product, CartItem } from '../types';

export function ProductCard({ product, onAdd }: { product: Product, onAdd: (item: CartItem) => void }) {
  return (
    <article className="bg-surface rounded-[2.5rem] shadow-card flex flex-col items-center text-center group hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300 p-6 pt-20 relative border border-primary/10 mt-16">
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl bg-surface-dim group-hover:scale-105 transition-transform duration-500">
        <Image 
          src={product.image} 
          alt={product.name}
          fill
          unoptimized
          className="object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="bg-primary-container text-primary text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
        {product.category}
      </div>
      
      <div className="flex flex-col flex-grow gap-2 w-full">
        <h3 className="font-extrabold text-xl text-gray-800 leading-tight">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-6 flex-grow line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between w-full mt-auto gap-4 pt-4 border-t border-gray-100">
          <span className="font-black text-2xl text-primary">{product.price.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}</span>
          <button 
            onClick={() => onAdd({ productId: product.id, name: product.name, price: product.price, quantity: 1, image: product.image })}
            className="bg-accent text-white font-bold h-12 px-6 rounded-full hover:bg-accent-hover transition-all shadow-accent-glow hover:shadow-accent-glow-hover flex items-center justify-center flex-shrink-0"
          >
            Añadir
          </button>
        </div>
      </div>
    </article>
  );
}
