
export default function Admin() {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6">Admin Panel</h1>

      <div className="bg-zinc-900 p-6 rounded-2xl">
        <p>Create, edit and manage lessons.</p>

        <div className="mt-4 flex gap-4">
          <button className="bg-green-500 px-4 py-2 rounded-xl">
            Create Lesson
          </button>

          <button className="bg-red-500 px-4 py-2 rounded-xl">
            Delete Lesson
          </button>
        </div>
      </div>
    </div>
  )
}
