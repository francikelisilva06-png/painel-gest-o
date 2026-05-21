import { create } from 'zustand';

export const useAppStore = create((set) => ({
  page: 'dashboard',
  activeChannel: 'all',
  theme: 'Modern Premium Dark',
  style: 'Futuristic Minimal',
  setPage: (newPage) => set({ page: newPage }),
  setChannel: (newChannel) => set({ activeChannel: newChannel }),
}));
