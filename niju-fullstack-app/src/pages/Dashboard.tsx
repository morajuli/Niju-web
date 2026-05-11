
import { Flame, Trophy, BookOpen } from 'lucide-react'

export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6">Welcome back 👋</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-zinc-900 rounded-2xl p-6">
          <Flame className="mb-2" />
          <p className="text-zinc-400">Study Streak</p>
          <h2 className="text-3xl font-bold">12 Days</h2>
        </div>

        <div className="bg-zinc-900 rounded-2xl p-6">
          <Trophy className="mb-2" />
          <p className="text-zinc-400">XP</p>
          <h2 className="text-3xl font-bold">2,430</h2>
        </div>

        <div className="bg-zinc-900 rounded-2xl p-6">
          <BookOpen className="mb-2" />
          <p className="text-zinc-400">Words Learned</p>
          <h2 className="text-3xl font-bold">528</h2>
        </div>
      </div>

      <button className="mt-8 bg-green-500 hover:bg-green-400 transition px-6 py-3 rounded-xl font-semibold">
        Continue Learning
      </button>
    </div>
  )
}
