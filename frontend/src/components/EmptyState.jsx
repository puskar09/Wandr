export default function EmptyState({ title, message }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-16 h-16 rounded-full bg-[#E8634A]/10 flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-[#E8634A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="font-['Playfair_Display'] text-xl text-[#111111] mb-2">{title || 'Your adventure begins with one destination.'}</h3>
      {message && <p className="text-[#9CA3AF] text-sm max-w-xs">{message}</p>}
    </div>
  );
}