
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b border-zinc-800">
      <h1 className="text-2xl font-bold">NiJu</h1>

      <div className="flex gap-4">
        <Link to="/">Dashboard</Link>
        <Link to="/lessons">Lessons</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  )
}
