import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWandrStore } from '../store/useWandrStore';

export default function JournalWrite() {
  const { id, journalId } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [visitedDate, setVisitedDate] = useState('');
  const [photoUrls, setPhotoUrls] = useState([]);
  const [saving, setSaving] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [autoSaved, setAutoSaved] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isAddingPhoto, setIsAddingPhoto] = useState(false);
  const [photoInput, setPhotoInput] = useState('');
  const textareaRef = useRef(null);
  const saveTimerRef = useRef(null);

  const addJournal = useWandrStore(s => s.addJournal);
  const updateJournal = useWandrStore(s => s.updateJournal);
  const journals = useWandrStore(s => s.journals);
  const fetchJournals = useWandrStore(s => s.fetchJournals);
  const destinations = useWandrStore(s => s.destinations);
  const destinationId = Number(id);
  const currentDest = destinations?.find(d => String(d.id) === String(destinationId));

  useEffect(() => {
    setMounted(true);
    fetchJournals(destinationId);
  }, [id]);

  useEffect(() => {
    if (journalId && journals[id]) {
      const existing = journals[id].find(j => String(j.id) === String(journalId));
      if (existing) {
        setTitle(existing.title || '');
        setBody(existing.body || '');
        setVisitedDate(existing.visited_date || '');
        setPhotoUrls(existing.photo_urls || []);
        setIsEditing(true);
      }
    }
  }, [journalId, id, journals]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [body]);

  useEffect(() => {
    if (isEditing && (title || body || photoUrls.length > 0)) {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      setAutoSaved(false);
      saveTimerRef.current = setTimeout(() => {
        handleAutoSave();
      }, 3000);
    }
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [title, body, photoUrls, isEditing]);

  const handleAutoSave = useCallback(async () => {
    if (!journalId || !id) return;
    try {
      await updateJournal(Number(journalId), {
        title: title.trim(),
        body: body.trim(),
        visited_date: visitedDate || null,
        photo_urls: photoUrls,
        destination_id: Number(id)
      });
      setAutoSaved(true);
      setTimeout(() => setAutoSaved(false), 2000);
    } catch (err) {
      console.error('Auto-save failed:', err);
    }
  }, [journalId, id, title, body, visitedDate, photoUrls, updateJournal]);

  const wordCount = body.trim().split(/\s+/).filter(Boolean).length;

  const handleBodyChange = (e) => {
    setBody(e.target.value);
  };

  const handleAddPhotoUrl = () => {
    const url = photoInput.trim();
    if (url && !photoUrls.includes(url)) {
      setPhotoUrls(prev => [...prev, url]);
      setPhotoInput('');
      setIsAddingPhoto(false);
    }
  };

  const handleRemovePhotoUrl = (urlToRemove) => {
    setPhotoUrls(prev => prev.filter(u => u !== urlToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!body.trim()) return;

    setSaving(true);
    setSaveError('');
    const destId = parseInt(id, 10);

    try {
      if (isEditing && journalId) {
        await updateJournal(Number(journalId), {
          title: title.trim(),
          body: body.trim(),
          visited_date: visitedDate || null,
          photo_urls: photoUrls,
          destination_id: destId
        });
      } else {
        await addJournal(destId, {
          title: title.trim(),
          body: body.trim(),
          visited_date: visitedDate || null,
          photo_urls: photoUrls
        });
      }
      navigate(`/#/destination/${id}`);
    } catch (error) {
      console.error('Failed to save journal:', error);
      const msg = error?.message || 'Failed to save entry. Please try again.';
      setSaveError(String(msg));
      setSaving(false);
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#E8634A] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#FAFAF8]"
    >
      <header className="sticky top-0 z-50 bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[rgba(0,0,0,0.08)]">
        <div className="flex justify-between items-center px-5 py-4">
          <Link to={`/#/destination/${id}`} className="flex items-center gap-2 text-[#111111] hover:text-[#E8634A] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <button
            onClick={handleSubmit}
            disabled={saving || !body.trim()}
            className="px-5 py-2.5 bg-[#E8634A] text-white rounded-full text-sm font-medium hover:bg-[#d55a42] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : isEditing ? 'Update' : 'Save Entry'}
          </button>
        </div>
      </header>

      <main className="px-5 md:px-16 py-8">
        <div className="max-w-3xl mx-auto w-full px-6 md:px-8 flex flex-col pb-40">
          <div className="font-mono text-xs text-black/60 font-bold uppercase tracking-widest mb-10">{currentDest?.name || 'DESTINATION'} — JOURNAL</div>

          <div className="mb-6">
            <input
              type="date"
              value={visitedDate}
              onChange={(e) => setVisitedDate(e.target.value)}
              className="font-['DM_Mono'] text-sm text-[#9CA3AF] bg-transparent border-none focus:outline-none cursor-pointer"
            />
          </div>

          <div className="mb-8">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give this memory a title..."
              className="w-full bg-transparent text-4xl md:text-5xl font-display outline-none placeholder-black/20 mb-8 border-none p-0 focus:ring-0"
            />
          </div>

          <div className="relative">
            <textarea
              ref={textareaRef}
              value={body}
              onChange={handleBodyChange}
              placeholder="What happened here..."
              rows={8}
              className="w-full bg-transparent text-lg font-sans outline-none placeholder-black/20 resize-none min-h-[50vh] border-none p-0 leading-relaxed focus:ring-0"
            />
          </div>

        {photoUrls.length > 0 && (
          <div className="flex overflow-x-auto gap-4 py-8 snap-x">
            {photoUrls.map((url, i) => (
              <div key={i} className="relative shrink-0">
                <img
                  src={url}
                  alt=""
                  className="h-32 w-32 md:h-48 md:w-48 object-cover rounded-xl snap-center"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <button
                  onClick={() => handleRemovePhotoUrl(url)}
                  className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm text-black w-6 h-6 rounded-full text-sm flex items-center justify-center cursor-pointer hover:bg-white shadow-sm"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {saveError && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{String(saveError)}</p>
          </div>
        )}
        </div>

        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md border border-black/10 shadow-lg rounded-full px-6 py-3 flex items-center gap-6 z-50">
          <div className="flex items-center gap-3 font-mono text-xs text-[#9CA3AF]">
            {autoSaved && (
              <span className="text-[#3B82F6] opacity-0 animate-[fadeIn_0.3s_ease-out_forwards]">Saved</span>
            )}
            <span>{wordCount} words</span>
          </div>

          {!isAddingPhoto ? (
            <button
              onClick={() => setIsAddingPhoto(true)}
              className="flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#E8634A] transition-colors"
            >
              <span className="text-lg">+</span> Photo
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <input
                type="url"
                value={photoInput}
                onChange={(e) => setPhotoInput(e.target.value)}
                placeholder="Photo URL..."
                className="w-32 text-sm bg-transparent border-b border-[rgba(0,0,0,0.2)] focus:outline-none focus:border-[#E8634A] text-[#111111]"
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddPhotoUrl(); } }}
                autoFocus
              />
              <button
                onClick={handleAddPhotoUrl}
                className="text-xs font-medium text-[#E8634A] hover:opacity-80"
              >
                Add
              </button>
              <button
                onClick={() => { setIsAddingPhoto(false); setPhotoInput(''); }}
                className="text-xs font-medium text-[#9CA3AF] hover:text-[#111111]"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </main>
    </motion.div>
  );
}