import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { updateMe } from '../api/client';

export default function Profile() {
  const { user, logout } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState(user?.bio || '');
  const [saving, setSaving] = useState(false);

  const initial = user?.name?.[0]?.toUpperCase() || 'W';

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateMe({ bio });
      setEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="px-5 md:px-16 py-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-24 h-24 rounded-full bg-[#E8634A] text-white text-4xl font-medium flex items-center justify-center mx-auto mb-4">
          {user?.avatar_url ? (
            <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover rounded-full" />
          ) : (
            initial
          )}
        </div>
        <h1 className="font-['Playfair_Display'] text-3xl italic text-[#111111] mb-1">
          {user?.name}
        </h1>
        <p className="font-['DM_Mono'] text-sm text-[#9CA3AF]">{user?.email}</p>
      </div>

      <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.08)] mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-['Playfair_Display'] text-xl">Bio</h2>
          {!editing ? (
            <button onClick={() => setEditing(true)} className="text-sm text-[#E8634A]">
              Edit
            </button>
          ) : (
            <button onClick={handleSave} disabled={saving} className="text-sm text-[#E8634A]">
              {saving ? 'Saving...' : 'Save'}
            </button>
          )}
        </div>
        {editing ? (
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full p-4 bg-[#FAFAF8] rounded-xl border border-[rgba(0,0,0,0.08)] focus:outline-none focus:border-[#E8634A] resize-none"
            rows={4}
            placeholder="Tell us about yourself..."
          />
        ) : (
          <p className="text-[#9CA3AF]">
            {bio || 'No bio yet. Click edit to add one.'}
          </p>
        )}
      </div>

      <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.08)] mb-6">
        <h2 className="font-['Playfair_Display'] text-xl mb-4">Your Journey</h2>
        <p className="text-[#9CA3AF] text-sm">
          Track your adventures and build your travel story.
        </p>
      </div>

      <button
        onClick={logout}
        className="w-full py-3 text-[#9CA3AF] hover:text-red-500 transition-colors text-center"
      >
        Log out
      </button>
    </main>
  );
}