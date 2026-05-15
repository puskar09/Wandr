import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import StatusPill from './StatusPill';

export default function DestinationCard({ destination, index }) {
  const imageSrc = destination.cover_image_url
    || `https://picsum.photos/seed/${destination.id || destination.name}/800/600`;

  return (
    <Link to={`/destination/${destination.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05, duration: 0.3 }}
        className="rounded-2xl overflow-hidden border border-black/5 bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer"
      >
        <div className="relative h-48 w-full overflow-hidden">
          <img
            src={imageSrc}
            alt={destination.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute top-4 right-4 z-20">
            <StatusPill status={destination.status} />
          </div>
          <div className="absolute bottom-4 left-4 z-20">
            <h3 className="font-display text-white text-2xl">{destination.name}</h3>
          </div>
        </div>
        <div className="bg-surface p-4">
          <p className="font-mono text-xs text-muted uppercase tracking-widest">
            {destination.country || 'Unknown'}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}