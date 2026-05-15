import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/useAuthStore';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const loginFn = useAuthStore(s => s.login);
  const registerFn = useAuthStore(s => s.register);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    try {
      if (isLogin) {
        await loginFn(email, password);
      } else {
        await registerFn(email, name, password);
      }
    } catch (err) {
      const errObj = err || {};
      const detail = errObj?.response?.data?.detail;
      const msg = errObj?.message;
      setErrorMsg(String(detail || msg || 'Something went wrong. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dotted-moving flex flex-col items-center justify-center px-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.08)] shadow-lg"
      >
        <h1 className="font-['Playfair_Display'] text-4xl italic text-center text-[#111111] mb-2">
          Wandr
        </h1>
        <p className="font-['Geist'] text-center text-[#9CA3AF] mb-8">
          Your journey starts here
        </p>

        <div className="flex mb-8 bg-[#FFFFFF] rounded-full p-1 border border-[rgba(0,0,0,0.08)]">
          <button
            onClick={() => { setIsLogin(true); setErrorMsg(''); }}
            className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors ${
              isLogin ? 'bg-[#E8634A] text-white' : 'text-[#9CA3AF]'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => { setIsLogin(false); setErrorMsg(''); }}
            className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors ${
              !isLogin ? 'bg-[#E8634A] text-white' : 'text-[#9CA3AF]'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-3 bg-white border border-[rgba(0,0,0,0.08)] rounded-xl focus:outline-none focus:border-[#E8634A]"
              required
            />
          )}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full px-4 py-3 bg-white border border-[rgba(0,0,0,0.08)] rounded-xl focus:outline-none focus:border-[#E8634A]"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-3 bg-white border border-[rgba(0,0,0,0.08)] rounded-xl focus:outline-none focus:border-[#E8634A]"
            required
            minLength={6}
          />
          {errorMsg ? (
            <p className="text-red-500 text-sm text-center">{String(errorMsg)}</p>
          ) : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#E8634A] text-white rounded-xl font-medium text-lg hover:bg-[#d55a42] transition-colors disabled:opacity-50"
          >
            {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}