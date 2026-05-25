"use client";

import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Lock, User } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function StaffLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();

  // If already logged in, redirect
  if (isAuthenticated) {
    router.push('/staff/dashboard');
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'staff@quickbite.edu' && password === 'admin123') {
      login();
    } else {
      setError('Credenciales incorrectas. Inténtalo de nuevo.');
    }
  };

  return (
    <div className="bg-background min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] -z-10"></div>
      
      <main className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 flex flex-col gap-8 border border-purple-50">
          
          <div className="flex flex-col items-center text-center gap-2">
            <div className="w-16 h-16 bg-primary-container text-primary rounded-full flex items-center justify-center mb-2">
              <User size={32} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Acceso del personal</h1>
            <p className="text-gray-500">Ingrese sus credenciales de sistema</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium text-center border border-red-100">
                {error}
              </div>
            )}
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">Usuario o correo</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-surface-dim border-none rounded-xl py-3 pl-12 pr-4 text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-primary focus:bg-white transition-colors"
                  placeholder="ej. staff@quickbite.edu"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface-dim border-none rounded-xl py-3 pl-12 pr-4 text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-primary focus:bg-white transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="mt-4 w-full bg-primary text-white font-semibold py-4 rounded-full flex justify-center items-center gap-2 hover:bg-primary-hover hover:scale-[1.02] transition-all"
            >
              Entrar al panel
            </button>
          </form>
          
          <div className="text-center">
            <Link href="/" className="text-sm font-medium text-primary hover:underline">
              Volver al catálogo
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
