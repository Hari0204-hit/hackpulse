export default function ActivityFeed() {
  return (
    <div className="mt-10 border border-zinc-800 bg-zinc-900/80 rounded-2xl p-6">

      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2">
          Recent Activity
        </h2>

        <p className="text-zinc-400">
          Live productivity updates from your sprint.
        </p>
      </div>

      <div className="space-y-4">

        <div className="flex items-start gap-4 border-b border-zinc-800 pb-4">
          <div className="w-3 h-3 rounded-full bg-green-500 mt-2"></div>

          <div>
            <p className="font-medium">
              Completed UI redesign task
            </p>

            <p className="text-zinc-400 text-sm">
              2 minutes ago
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 border-b border-zinc-800 pb-4">
          <div className="w-3 h-3 rounded-full bg-blue-500 mt-2"></div>

          <div>
            <p className="font-medium">
              Updated analytics dashboard
            </p>

            <p className="text-zinc-400 text-sm">
              18 minutes ago
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 border-b border-zinc-800 pb-4">
          <div className="w-3 h-3 rounded-full bg-yellow-500 mt-2"></div>

          <div>
            <p className="font-medium">
              Mobile responsiveness improvements
            </p>

            <p className="text-zinc-400 text-sm">
              1 hour ago
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-3 h-3 rounded-full bg-purple-500 mt-2"></div>

          <div>
            <p className="font-medium">
              Sprint planning completed
            </p>

            <p className="text-zinc-400 text-sm">
              Yesterday
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}