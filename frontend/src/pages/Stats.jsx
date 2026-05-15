import { useState, useEffect } from 'react';
import { getStats } from '../api/client';

export default function Stats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      try {
        const data = await getStats();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    }
    fetch();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#E8634A] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const statCards = [
    { label: 'Total Destinations', value: stats?.total_destinations || 0, color: 'text-[#E8634A]' },
    { label: 'Been There', value: stats?.been_there_count || 0, color: 'text-green-600' },
    { label: 'Journal Entries', value: stats?.total_journal_entries || 0, color: 'text-[#3B82F6]' },
    { label: 'Countries', value: stats?.countries_visited?.length || 0, color: 'text-purple-600' }
  ];

  return (
    <main className="px-5 md:px-16 py-8 max-w-7xl mx-auto">
      <h1 className="font-['Playfair_Display'] text-4xl italic text-[#111111] mb-8">
        Your journey so far
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.08)]">
            <div className={`font-['DM_Mono'] text-4xl font-medium ${stat.color} mb-2`}>
              {stat.value}
            </div>
            <div className="text-[#9CA3AF] text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.08)]">
        <h2 className="font-['Playfair_Display'] text-xl mb-4">Countries Visited</h2>
        {stats?.countries_visited?.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {stats.countries_visited.map((country, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-['DM_Mono'] text-sm uppercase"
              >
                {country}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-[#9CA3AF]">No countries added yet</p>
        )}
      </div>
    </main>
  );
}