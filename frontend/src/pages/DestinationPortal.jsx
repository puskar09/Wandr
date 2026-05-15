import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWandrStore } from '../store/useWandrStore';
import StatusPill from '../components/StatusPill';
import EmptyState from '../components/EmptyState';

const tabs = ['Journal', 'Itinerary', 'Transport', 'Memories'];

export default function DestinationPortal() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Journal');
  const [destination, setDestination] = useState(null);
  const destinations = useWandrStore(s => s.destinations);
  const journals = useWandrStore(s => s.journals || {});
  const fetchJournals = useWandrStore(s => s.fetchJournals);
  const deleteJournal = useWandrStore(s => s.deleteJournal);

  useEffect(() => {
    const dest = destinations.find(d => d.id === parseInt(id));
    if (dest) {
      setDestination(dest);
      fetchJournals(dest.id);
    }
  }, [id]);

  const handleDeleteJournal = async (journalId) => {
    if (window.confirm('Delete this entry?')) {
      await deleteJournal(journalId, parseInt(id));
    }
  };

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#E8634A] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const journalEntries = (journals[parseInt(id)] || []).filter(Boolean);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-[rgba(0,0,0,0.08)]">
        <div className="flex justify-between items-center px-5 py-4">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-[#111111] hover:text-[#E8634A] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-['DM_Mono'] text-xs uppercase hidden md:inline">Back</span>
          </button>
          <span className="font-['Playfair_Display'] text-xl italic">Wandr</span>
          <div />
        </div>
      </header>

      <section
        className="bg-cover bg-center bg-no-repeat relative h-[40vh] min-h-[300px] w-full pt-16 md:pt-20"
        style={{ backgroundImage: `url('${destination.cover_image_url || `https://picsum.photos/seed/${destination.id || 'wandr'}/1920/600`}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full px-5 md:px-16 pb-6 z-10">
          <StatusPill status={destination.status} className="mb-3" />
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl text-white">
            {destination.name}
          </h1>
          <p className="font-['DM_Mono'] text-sm text-white/80 mt-2 flex items-center gap-2">
            {destination.country && <span>{destination.country}</span>}
            {destination.target_date && <span>• {destination.target_date}</span>}
          </p>
        </div>
      </section>

      <div className="px-5 md:px-16 py-6 max-w-7xl mx-auto">
        <div className="flex gap-6 border-b border-[rgba(0,0,0,0.08)] pb-4 mb-6 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative pb-4 whitespace-nowrap font-['Geist'] text-sm font-medium transition-colors ${
                activeTab === tab ? 'text-[#E8634A]' : 'text-[#9CA3AF] hover:text-[#111111]'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#E8634A] rounded-full" />
              )}
            </button>
          ))}
        </div>

        {activeTab === 'Journal' && (
          <div className="space-y-4">
            {journalEntries.length === 0 ? (
              <EmptyState title="No entries yet" message="Write about this place..." />
            ) : (
              journalEntries.map(entry => entry && (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => navigate(`/destination/${id}/write/${entry.id}`)}
                  className="bg-white rounded-xl p-5 border border-[rgba(0,0,0,0.08)] hover:border-[rgba(0,0,0,0.12)] transition-colors cursor-pointer hover:bg-black/5"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      {entry.visited_date && (
                        <span className="font-['DM_Mono'] text-xs text-[#9CA3AF] uppercase tracking-wider">
                          {formatDate(entry.visited_date)}
                        </span>
                      )}
                      <h3 className="font-['Playfair_Display'] text-xl text-[#111111] mt-1">
                        {entry.title || 'Untitled Entry'}
                      </h3>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDeleteJournal(entry.id); }}
                      className="text-[#9CA3AF] hover:text-[#E8634A] transition-colors p-1"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed line-clamp-3">
                    {entry.body}
                  </p>
                  {entry.photo_urls?.length > 0 && (
                    <div className="mt-3 flex gap-2 overflow-x-auto">
                      {entry.photo_urls.slice(0, 4).map((url, i) => (
                        <img key={i} src={url} alt="" className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                      ))}
                    </div>
                  )}
                </motion.article>
              ))
            )}

            <Link
              to={`/destination/${id}/write`}
              className="fixed bottom-24 md:bottom-8 right-5 md:right-16 w-14 h-14 bg-[#E8634A] rounded-full shadow-lg flex items-center justify-center text-white z-30"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </Link>
          </div>
        )}

        {activeTab === 'Itinerary' && (
          <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.08)] text-center">
            <div className="w-16 h-16 bg-[#3B82F6]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#3B82F6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <h3 className="font-['Playfair_Display'] text-xl mb-2">Plan your days</h3>
            <p className="text-[#9CA3AF] text-sm">Coming soon — Build your perfect itinerary</p>
          </div>
        )}

        {activeTab === 'Transport' && (
          <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.08)] text-center">
            <div className="w-16 h-16 bg-[#3B82F6]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#3B82F6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
            <h3 className="font-['Playfair_Display'] text-xl mb-2">Store your bookings</h3>
            <p className="text-[#9CA3AF] text-sm">Coming soon — Keep all travel details in one place</p>
          </div>
        )}

        {activeTab === 'Memories' && (
          <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.08)] text-center">
            <div className="w-16 h-16 bg-[#E8634A]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#E8634A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-['Playfair_Display'] text-xl mb-2">Your photos</h3>
            <p className="text-[#9CA3AF] text-sm">Coming soon — A gallery of memories</p>
          </div>
        )}
      </div>
    </div>
  );
}