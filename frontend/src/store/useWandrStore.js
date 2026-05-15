import { create } from 'zustand';
import { createDestination, getDestinations, updateDestination, deleteDestination, getJournals, createJournal, updateJournal, deleteJournal, getJournal } from '../api/client';

export const useWandrStore = create((set, get) => ({
  destinations: [],
  activeFilter: 'ALL',
  loading: false,
  journals: {},

  setActiveFilter: (filter) => set({ activeFilter: filter }),

  fetchDestinations: async () => {
    set({ loading: true });
    try {
      const data = await getDestinations();
      set({ destinations: Array.isArray(data) ? data : [], loading: false });
    } catch {
      set({ destinations: [], loading: false });
    }
  },

  addDestination: async (data) => {
    const tempId = -Date.now();
    const optimistic = {
      id: tempId,
      name: data.name || '',
      country: data.country || null,
      status: data.status || 'DREAMING',
      cover_image_url: data.cover_image_url || null,
      description: data.description || null,
      target_date: data.target_date || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    set((state) => ({ destinations: [optimistic, ...(state.destinations || [])] }));
    try {
      const created = await createDestination(data);
      set((state) => ({ destinations: (state.destinations || []).map(d => d.id === tempId ? created : d) }));
      return created;
    } catch (error) {
      set((state) => ({ destinations: (state.destinations || []).filter(d => d.id !== tempId) }));
      throw error;
    }
  },

  updateDestination: async (id, data) => {
    set(state => {
      const current = Array.isArray(state.destinations) ? state.destinations : [];
      return { destinations: current.map(d => d.id === id ? { ...d, ...data } : d) };
    });
    try {
      const updated = await updateDestination(id, data);
      set(state => {
        const current = Array.isArray(state.destinations) ? state.destinations : [];
        return { destinations: current.map(d => d.id === id ? updated : d) };
      });
    } catch {
      set({ destinations: [] });
    }
  },

  deleteDestination: async (id) => {
    set(state => {
      const current = Array.isArray(state.destinations) ? state.destinations : [];
      return { destinations: current.filter(d => d.id !== id) };
    });
    try {
      await deleteDestination(id);
    } catch {
      set({ destinations: [] });
    }
  },

  fetchJournals: async (destinationId) => {
    try {
      const entries = await getJournals(destinationId);
      const safeEntries = Array.isArray(entries) ? entries : [];
      set(state => {
        const key = Number(destinationId);
        return { journals: { ...state.journals, [key]: safeEntries } };
      });
    } catch {
      set(state => {
        const key = Number(destinationId);
        return { journals: { ...state.journals, [key]: [] } };
      });
    }
  },

  addJournal: async (destinationId, data) => {
    const tempId = -Date.now();
    const key = Number(destinationId);
    const optimistic = {
      id: tempId,
      destination_id: key,
      title: data.title || '',
      body: data.body || '',
      visited_date: data.visited_date || null,
      photo_urls: data.photo_urls || [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    set(state => {
      const current = state.journals[key] || [];
      return { journals: { ...state.journals, [key]: [optimistic, ...current] } };
    });
    try {
      const created = await createJournal(key, data);
      set(state => {
        const current = state.journals[key] || [];
        const updated = current.map(e => e.id === tempId ? created : e);
        return { journals: { ...state.journals, [key]: updated } };
      });
      return created;
    } catch (error) {
      set(state => {
        const current = state.journals[key] || [];
        const filtered = current.filter(e => e.id !== tempId);
        return { journals: { ...state.journals, [key]: filtered } };
      });
      throw error;
    }
  },

  updateJournal: async (journalId, data) => {
    const key = Number(data.destination_id);
    const original = get().journals[key]?.find(e => e.id === journalId);
    set(state => {
      const current = state.journals[key] || [];
      return { journals: { ...state.journals, [key]: current.map(e => e.id === journalId ? { ...e, ...data } : e) } };
    });
    try {
      const updated = await updateJournal(journalId, data);
      set(state => {
        const current = state.journals[key] || [];
        return { journals: { ...state.journals, [key]: current.map(e => e.id === journalId ? updated : e) } };
      });
      return updated;
    } catch {
      if (original) {
        set(state => {
          const current = state.journals[key] || [];
          return { journals: { ...state.journals, [key]: current.map(e => e.id === journalId ? original : e) } };
        });
      }
      throw new Error('Failed to update journal');
    }
  },

  deleteJournal: async (journalId, destinationId) => {
    const key = Number(destinationId);
    set(state => {
      const current = state.journals[key] || [];
      const filtered = current.filter(e => e.id !== journalId);
      return { journals: { ...state.journals, [key]: filtered } };
    });
    try {
      await deleteJournal(journalId);
    } catch {
      set(state => ({ journals: { ...state.journals, [key]: [] } }));
    }
  },
}));