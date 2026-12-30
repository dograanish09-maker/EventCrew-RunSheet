
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-950 text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">

      <Link href="/" className="text-2xl font-bold text-indigo-400">
        EventCrew
      </Link>

      <div className="flex flex-wrap gap-5">
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/about">About</Link>
        <Link href="/login">Login</Link>
      </div>

    </nav>
  );
}
