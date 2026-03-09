import { create } from 'zustand';

const useUIStore = create((set) => ({
  // State
  activeTab: 'login',
  notifications: [],
  sidebarCollapsed: false,

  // Actions
  setActiveTab: (tab) => {
    set({ activeTab: tab });
  },

  addNotification: (notification) => {
    const newNotification = {
      id: Date.now(),
      ...notification,
      timestamp: new Date()
    };
    
    set((state) => ({
      notifications: [...state.notifications, newNotification]
    }));
    
    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      set((state) => ({
        notifications: state.notifications.filter(
          (n) => n.id !== newNotification.id
        )
      }));
    }, 5000);
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter(
        (notification) => notification.id !== id
      )
    }));
  },

  clearNotifications: () => {
    set({ notifications: [] });
  },

  toggleSidebar: () => {
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
  }
}));

export default useUIStore;