import { create } from 'zustand';
import { io } from 'socket.io-client';

interface SidebarItem {
  id: string;
  sidebarId: string;
  type: string;
  content: any;
  position: number;
  companyId: string | null;
}

interface CrudStore {
  items: Record<string, SidebarItem[]>;
  loading: boolean;
  fetchItems: (sidebarId: string) => Promise<void>;
  addItem: (sidebarId: string, type: string, content: any) => Promise<void>;
  bulkAddItems: (sidebarId: string, items: { type: string, content: any }[]) => Promise<void>;
  updateItem: (id: string, content: any, position?: number) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  reorderItems: (sidebarId: string, startIndex: number, endIndex: number) => Promise<void>;
  exportCsv: (sidebarId: string) => Promise<void>;
}

const socket = io();

export const useCrudStore = create<CrudStore>((set, get) => {
  // Listen for real-time updates
  socket.on('sidebarUpdate', ({ sidebarId }) => {
    get().fetchItems(sidebarId);
  });

  return {
    items: {},
    loading: false,

    fetchItems: async (sidebarId) => {
      const token = localStorage.getItem('token');
      if (!token) return;

      set({ loading: true });
      try {
        const res = await fetch(`/api/sidebar-items/${sidebarId}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          return;
        }
        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }
        const contentType = res.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
          throw new Error('Server returned non-JSON response');
        }
        const data = await res.json();
        const parsedData = data.map((item: any) => ({
          ...item,
          content: JSON.parse(item.content)
        }));
        set((state) => ({
          items: { ...state.items, [sidebarId]: parsedData },
          loading: false
        }));
      } catch (error) {
        console.error('Fetch error:', error);
        set({ loading: false });
      }
    },

    addItem: async (sidebarId, type, content) => {
      const currentItems = get().items[sidebarId] || [];
      const position = currentItems.length;

      try {
        const token = localStorage.getItem('token');
        const res = await fetch('/api/sidebar-items', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ sidebarId, type, content, position })
        });
        if (res.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          return;
        }
        if (res.ok) {
          get().fetchItems(sidebarId);
        }
      } catch (error) {
        console.error('Add error:', error);
      }
    },

    bulkAddItems: async (sidebarId, newItems) => {
      const currentItems = get().items[sidebarId] || [];
      let nextPosition = currentItems.length;

      try {
        const token = localStorage.getItem('token');
        // We'll do them sequentially or in parallel, but for simplicity and to avoid race conditions on position:
        for (const item of newItems) {
          await fetch('/api/sidebar-items', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ 
              sidebarId, 
              type: item.type, 
              content: item.content, 
              position: nextPosition++ 
            })
          });
        }
        get().fetchItems(sidebarId);
      } catch (error) {
        console.error('Bulk add error:', error);
      }
    },

    updateItem: async (id, content, position) => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`/api/sidebar-items/${id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ content, position })
        });
        if (res.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          return;
        }
        if (res.ok) {
          const updated = await res.json();
          get().fetchItems(updated.sidebarId);
        }
      } catch (error) {
        console.error('Update error:', error);
      }
    },

    deleteItem: async (id) => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`/api/sidebar-items/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          return;
        }
        if (res.ok) {
          // Find which sidebarId this item belonged to
          const allItems = get().items;
          let targetSidebarId = '';
          for (const sid in allItems) {
            if (allItems[sid].some(item => item.id === id)) {
              targetSidebarId = sid;
              break;
            }
          }
          if (targetSidebarId) get().fetchItems(targetSidebarId);
        }
      } catch (error) {
        console.error('Delete error:', error);
      }
    },

    reorderItems: async (sidebarId, startIndex, endIndex) => {
      const currentItems = [...(get().items[sidebarId] || [])];
      const [removed] = currentItems.splice(startIndex, 1);
      currentItems.splice(endIndex, 0, removed);

      // Optimistic update
      set((state) => ({
        items: { ...state.items, [sidebarId]: currentItems }
      }));

      // Persist positions
      const token = localStorage.getItem('token');
      await Promise.all(currentItems.map((item, index) => 
        fetch(`/api/sidebar-items/${item.id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ position: index })
        })
      ));
    },

    exportCsv: async (sidebarId) => {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/export/csv/${sidebarId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `powerbi_${sidebarId}_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };
});
