import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWandrStore } from '../store/useWandrStore';

const statusOptions = [
  { value: 'DREAMING', label: 'Dreaming' },
  { value: 'PLANNING', label: 'Planning' },
  { value: 'BEEN_THERE', label: 'Been There' }
];

export default function AddDestinationModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [status, setStatus] = useState('DREAMING');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const addDestination = useWandrStore(s => s.addDestination);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setErrorMsg('');
    try {
      await addDestination({
        name: name.trim(),
        country: country.trim() || null,
        status,
        cover_image_url: coverImageUrl.trim() || null
      });
      setName('');
      setCountry('');
      setStatus('DREAMING');
      setCoverImageUrl('');
      onClose();
    } catch (error) {
      console.error('Failed to add destination:', error);
      setErrorMsg(String(error?.message || 'Failed to add destination'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 z-40"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 z-50 max-h-[85vh] overflow-y-auto"
          >
            <div className="w-12 h-1 bg-[#9CA3AF] rounded-full mx-auto mb-6" />
            <h2 className="font-['Playfair_Display'] text-2xl italic text-[#111111] mb-6">
              Where do you dream of going?
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Destination name"
                  className="w-full px-4 py-3 bg-[#FAFAF8] border border-[rgba(0,0,0,0.08)] rounded-xl text-lg focus:outline-none focus:border-[#E8634A]"
                  required
                />
              </div>
              <div>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-4 py-2 bg-[#FAFAF8] border border-[rgba(0,0,0,0.08)] rounded-lg font-['DM_Mono'] text-sm focus:outline-none focus:border-[#E8634A]"
                >
                  <option value="" disabled>Select a Country</option>
                  {['India', 'Japan', 'Italy', 'USA', 'France', 'Switzerland', 'Vietnam', 'Indonesia', 'Thailand', 'Spain', 'UAE', 'UK', 'Australia'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <input
                  type="text"
                  value={coverImageUrl}
                  onChange={(e) => setCoverImageUrl(e.target.value)}
                  placeholder="Cover image URL (optional)"
                  className="w-full px-4 py-2 bg-[#FAFAF8] border border-[rgba(0,0,0,0.08)] rounded-lg text-sm focus:outline-none focus:border-[#E8634A]"
                />
              </div>
              <div className="flex gap-2">
                {statusOptions.map(option => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setStatus(option.value)}
                    className={`flex-1 py-2 rounded-full text-sm font-['DM_Mono'] uppercase tracking-wider border transition-colors ${
                      status === option.value
                        ? 'bg-[#E8634A] text-white border-[#E8634A]'
                        : 'bg-white text-[#9CA3AF] border-[rgba(0,0,0,0.08)] hover:border-[#E8634A]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              {errorMsg ? (
                <p className="text-red-500 text-sm text-center">{errorMsg}</p>
              ) : null}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#E8634A] text-white rounded-xl font-medium text-lg hover:bg-[#d55a42] transition-colors disabled:opacity-50"
              >
                {loading ? 'Adding...' : 'Add to Wandr'}
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}