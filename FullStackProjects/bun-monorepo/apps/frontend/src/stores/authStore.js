import { create } from 'zustand';

const useAuthStore = create((set) => ({
  // State
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  // Initialize from localStorage
  initialize: () => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        set({
          user,
          isAuthenticated: true
        });
      } catch (error) {
        console.error('Failed to parse user from localStorage', error);
        localStorage.removeItem('user');
      }
    }
  },

  // Actions
  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: credentials.username, password: credentials.password }),
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.accessToken);
        const user = {
          id: '1',
          username: credentials.username,
          email: credentials.username,
          role: data.role
        };

        localStorage.setItem('user', JSON.stringify(user));

        set({
          user,
          isAuthenticated: true,
          loading: false
        });

        return { success: true, user };
      } else {
        throw new Error(data.message || 'Login failed');
      }
    } catch (error) {
      set({
        error: error.message || 'Login failed',
        loading: false
      });
      return { success: false, error: error.message || 'Login failed' };
    }
  },

  signup: async (userData) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(userData),
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.accessToken);
        const user = {
          id: data.user.id,
          username: data.user.userName,
          email: data.user.email,
          fullName: data.user.fullName,
          phone: data.user.phone,
          company: data.user.company,
          role: data.role
        };

        localStorage.setItem('user', JSON.stringify(user));

        set({
          user,
          isAuthenticated: true,
          loading: false
        });

        return { success: true, user };
      } else {
        throw new Error(data.message || 'Signup failed');
      }
    } catch (error) {
      set({
        error: error.message || 'Signup failed',
        loading: false
      });
      return { success: false, error: error.message || 'Signup failed' };
    }
  },

  logout: () => {
    localStorage.clear();
    set({
      user: null,
      isAuthenticated: false,
      error: null
    });
  },

  clearError: () => {
    set({ error: null });
  },

  setUser: (user) => {
    set({ user });
  }
}));

export default useAuthStore;