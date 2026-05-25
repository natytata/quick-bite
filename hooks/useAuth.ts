"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('qbu_staff_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
    setIsLoaded(true);
  }, []);

  const login = () => {
    localStorage.setItem('qbu_staff_auth', 'true');
    setIsAuthenticated(true);
    router.push('/staff/dashboard');
  };

  const logout = () => {
    localStorage.removeItem('qbu_staff_auth');
    setIsAuthenticated(false);
    router.push('/staff-login');
  };

  return { isAuthenticated, isLoaded, login, logout };
}
