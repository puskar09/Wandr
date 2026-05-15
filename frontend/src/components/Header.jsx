import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

export default function Header() {
  const { user } = useAuthStore();
  const initial = user?.name?.[0]?.toUpperCase() || 'W';

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[rgba(0,0,0,0.08)]">
      <div className="flex justify-between items-center w-full px-5 md:px-16 py-4">
        <Link to="/" className="font-['Playfair_Display'] text-2xl italic text-[#111111]">
          Wandr
        </Link>
        <Link to="/profile" className="w-10 h-10 rounded-full overflow-hidden border border-[rgba(0,0,0,0.08)] flex items-center justify-center bg-[#E8634A] text-white font-medium">
          {user?.avatar_url ? (
            <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            initial
          )}
        </Link>
      </div>
    </header>
  );
}