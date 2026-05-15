import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWandrStore } from '../store/useWandrStore';
import DestinationCard from '../components/DestinationCard';
import AddDestinationModal from '../components/AddDestinationModal';
import EmptyState from '../components/EmptyState';

const filters = [
  { value: 'ALL', label: 'All' },
  { value: 'DREAMING', label: 'Dreaming' },
  { value: 'PLANNING', label: 'Planning' },
  { value: 'BEEN_THERE', label: 'Been There' }
];

export default function Home() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const destinations = useWandrStore(s => (s.destinations || []));
  const activeFilter = useWandrStore(s => s.activeFilter);
  const loading = useWandrStore(s => s.loading);
  const setActiveFilter = useWandrStore(s => s.setActiveFilter);

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 50);
    useWandrStore.getState().fetchDestinations();
    return () => clearTimeout(timer);
  }, []);

  const safeDestinations = Array.isArray(destinations) ? destinations : [];
  const displayed = safeDestinations.filter(d => activeFilter === 'ALL' || String(d.status).toUpperCase() === String(activeFilter).toUpperCase());

  if (!isReady) {
    return (
      <main className="px-5 md:px-16 py-8 max-w-7xl mx-auto w-full">
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-[#E8634A] border-t-transparent rounded-full animate-spin" />
        </div>
      </main>
    );
  }

  return (
    <main className="px-5 md:px-16 py-8 max-w-7xl mx-auto w-full">
      <section className="mb-12">
        <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl italic text-[#111111] mb-4">
          Where next?
        </h1>
        <p className="text-[#9CA3AF] max-w-2xl">
          Curate your travel aspirations, organize your upcoming journeys, and document your memories in a single, beautifully designed space.
        </p>
      </section>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {filters.map(filter => (
          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            className={`px-4 py-2 rounded-full text-sm font-['DM_Mono'] uppercase tracking-wider whitespace-nowrap transition-colors ${
              activeFilter === filter.value
                ? 'bg-[#111111] text-white'
                : 'bg-white text-[#9CA3AF] border border-[rgba(0,0,0,0.08)] hover:border-[#111111]'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-[#E8634A] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : displayed.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((destination, index) => (
            destination ? (
              <DestinationCard key={destination.id || index} destination={destination} index={index} />
            ) : null
          ))}
        </div>
      )}

      <motion.button
        onClick={() => setShowAddModal(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-24 md:bottom-8 right-5 md:right-16 w-14 h-14 bg-[#111111] rounded-full shadow-lg flex items-center justify-center text-white z-30"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </motion.button>

      <AddDestinationModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-[rgba(0,0,0,0.08)] z-40">
        <div className="flex justify-around items-center h-16">
          <Link to="/" className="flex flex-col items-center text-[#E8634A] py-2 px-4">
            <svg className="w-6 h-6 mb-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </svg>
            <span className="font-['DM_Mono'] text-xs uppercase">Explore</span>
          </Link>
          <Link to="/stats" className="flex flex-col items-center text-[#9CA3AF] py-2 px-2">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span className="font-['DM_Mono'] text-xs uppercase">Stats</span>
          </Link>
          <Link to="/profile" className="flex flex-col items-center text-[#9CA3AF] py-2 px-2">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="font-['DM_Mono'] text-xs uppercase">Profile</span>
          </Link>
        </div>
      </nav>
    </main>
  );
}