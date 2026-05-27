export default function TaskBoard() {
  return (
    <div className="mt-10">

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold">
          Sprint Tasks
        </h2>

        <button className="bg-blue-600 hover:bg-blue-500 transition px-4 py-2 rounded-lg font-medium">
          + Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Todo */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
          <h3 className="text-xl font-bold mb-4">
            To Do
          </h3>

          <div className="space-y-4">

            <div className="bg-black border border-zinc-800 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">

                <p className="font-semibold">
                  Mobile Responsiveness
                </p>

                <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">
                  High
                </span>

              </div>

              <p className="text-zinc-400 text-sm">
                Optimize dashboard layout for smaller screens.
              </p>
            </div>

          </div>
        </div>

        {/* In Progress */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
          <h3 className="text-xl font-bold mb-4">
            In Progress
          </h3>

          <div className="space-y-4">

            <div className="bg-black border border-zinc-800 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">

                <p className="font-semibold">
                  Analytics Dashboard
                </p>

                <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">
                  Medium
                </span>

              </div>

              <p className="text-zinc-400 text-sm">
                Building productivity insights and metrics.
              </p>
            </div>

          </div>
        </div>

        {/* Completed */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
          <h3 className="text-xl font-bold mb-4">
            Completed
          </h3>

          <div className="space-y-4">

            <div className="bg-black border border-zinc-800 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">

                <p className="font-semibold">
                  UI Revamp
                </p>

                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                  Done
                </span>

              </div>

              <p className="text-zinc-400 text-sm">
                Redesigned dashboard experience successfully.
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}