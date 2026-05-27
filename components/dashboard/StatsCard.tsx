interface StatsCardProps {
  title: string;
  value: string;
}

export default function StatsCard({
  title,
  value,
}: StatsCardProps) {
  return (
    <div className="relative overflow-hidden border border-zinc-800 bg-zinc-900/80 backdrop-blur-xl rounded-2xl p-6 hover:border-blue-500 transition-all duration-300 hover:scale-[1.03] group">

      {/* Glow Effect */}
      <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 transition duration-300"></div>

      <div className="relative z-10">
        <h2 className="text-2xl font-bold mb-3">
          {title}
        </h2>

        <p className="text-zinc-400 text-xl">
          {value}
        </p>
      </div>

    </div>
  );
}