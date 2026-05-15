const statusConfig = {
  DREAMING: { label: 'Dreaming', bg: 'bg-purple-100 text-purple-700' },
  PLANNING: { label: 'Planning', bg: 'bg-blue-100 text-blue-700' },
  BEEN_THERE: { label: 'Been There', bg: 'bg-orange-100 text-[#E8634A]' }
};

export default function StatusPill({ status, className = '' }) {
  const config = statusConfig[status] || statusConfig.DREAMING;
  
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-['DM_Mono'] uppercase tracking-wider border border-white/20 backdrop-blur-sm ${config.bg} ${className}`}>
      {config.label}
    </span>
  );
}