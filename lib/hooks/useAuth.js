/**
 * useAuth Hook - Authentication state management
 */

import { useState, useEffect } from 'react';
import authService from '../services/auth.service';

export const useAuth = () => {
  const [authState, setAuthState] = useState({
    isAuthenticated: false,
    user: null,
    loading: true
  });

  useEffect(() => {
    // Subscribe to auth state changes
    const unsubscribe = authService.onAuthStateChange(({ isAuthenticated, user }) => {
      setAuthState({
        isAuthenticated,
        user,
        loading: false
      });
    });

    // Initial auth state
    const initialState = authService.getAuthState();
    setAuthState({
      ...initialState,
      loading: false
    });

    return unsubscribe;
  }, []);

  const login = async (credentials) => {
    setAuthState(prev => ({ ...prev, loading: true }));
    try {
      const result = await authService.login(credentials);
      return result;
    } catch (error) {
      setAuthState(prev => ({ ...prev, loading: false }));
      throw error;
    }
  };

  const register = async (userData) => {
    setAuthState(prev => ({ ...prev, loading: true }));
    try {
      const result = await authService.register(userData);
      return result;
    } catch (error) {
      setAuthState(prev => ({ ...prev, loading: false }));
      throw error;
    }
  };

  const logout = async () => {
    await authService.logout();
  };

  return {
    ...authState,
    login,
    register,
    logout,
    hasRole: authService.hasRole.bind(authService),
    hasPermission: authService.hasPermission.bind(authService)
  };
};