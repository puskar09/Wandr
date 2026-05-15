import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { useAuthStore } from './store/useAuthStore';
import Header from './components/Header';
import Home from './pages/Home';
import DestinationPortal from './pages/DestinationPortal';
import JournalWrite from './pages/JournalWrite';
import Stats from './pages/Stats';
import Profile from './pages/Profile';
import Auth from './pages/Auth';

function AuthGuard({ children }) {
  const hasHydrated = useAuthStore(s => s._hasHydrated);
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);
  
  if (!hasHydrated) return null;
  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  return children;
}

function PublicRoute({ children }) {
  const hasHydrated = useAuthStore(s => s._hasHydrated);
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);
  
  if (!hasHydrated) return null;
  if (isAuthenticated) return <Navigate to="/" replace />;
  return children;
}

function App() {
  const initRef = useRef(false);

  useEffect(() => {
    if (!initRef.current) {
      initRef.current = true;
      setTimeout(() => {
        useAuthStore.getState().initAuth();
      }, 50);
    }
  }, []);

  return (
    <HashRouter>
      <div className="min-h-screen bg-[#FAFAF8]">
        <Routes>
          <Route path="/auth" element={<PublicRoute><Auth /></PublicRoute>} />
          <Route path="/" element={<AuthGuard><Header /><Home /></AuthGuard>} />
          <Route path="/destination/:id" element={<AuthGuard><DestinationPortal /></AuthGuard>} />
          <Route path="/destination/:id/write" element={<AuthGuard><JournalWrite /></AuthGuard>} />
          <Route path="/destination/:id/write/:journalId" element={<AuthGuard><JournalWrite /></AuthGuard>} />
          <Route path="/stats" element={<AuthGuard><Header /><Stats /></AuthGuard>} />
          <Route path="/profile" element={<AuthGuard><Header /><Profile /></AuthGuard>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;