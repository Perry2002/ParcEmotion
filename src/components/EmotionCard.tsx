import { EmotionConfig } from '../types';

interface EmotionCardProps {
  config: EmotionConfig;
  onClick: () => void;
}

export default function EmotionCard({ config, onClick }: EmotionCardProps) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group"
      style={{ background: config.gradient }}
      onClick={onClick}
    >
      <div className="relative z-10">
        <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
          {config.icon}
        </div>
        <h3 className="text-2xl font-semibold text-white mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
          {config.name}
        </h3>
        <p className="text-white/90 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {config.description}
        </p>
      </div>

      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
    </div>
  );
}
