
const lessons = [
  { title: 'Travel Vocabulary', level: 'A2' },
  { title: 'Business English', level: 'B2' },
  { title: 'Daily Verbs', level: 'A1' }
]

export default function Lessons() {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6">Lessons</h1>

      <div className="grid md:grid-cols-3 gap-4">
        {lessons.map((lesson) => (
          <div
            key={lesson.title}
            className="bg-zinc-900 p-5 rounded-2xl"
          >
            <h2 className="text-xl font-semibold">{lesson.title}</h2>
            <p className="text-zinc-400">{lesson.level}</p>

            <button className="mt-4 bg-purple-500 px-4 py-2 rounded-xl">
              Start
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
