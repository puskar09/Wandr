import { Link } from 'react-router-dom';
import StatusPill from './StatusPill';

export default function JournalEntry({ entry, destinationId, onDelete }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <article className="bg-white rounded-xl p-4 border border-[rgba(0,0,0,0.08)] hover:border-[rgba(0,0,0,0.12)] transition-colors">
      <div className="flex justify-between items-start mb-2">
        <div>
          {entry.visited_date && (
            <span className="font-['DM_Mono'] text-xs text-[#9CA3AF] uppercase tracking-wider">
              {formatDate(entry.visited_date)}
            </span>
          )}
          <h3 className="font-medium text-[#111111] mt-1">
            {entry.title || 'Untitled Entry'}
          </h3>
        </div>
        <button
          onClick={() => onDelete(entry.id)}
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
        <div className="mt-3 grid grid-cols-3 gap-2">
          {entry.photo_urls.slice(0, 3).map((url, i) => (
            <div key={i} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
              <img src={url} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      )}
    </article>
  );
}