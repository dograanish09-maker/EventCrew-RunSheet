
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white text-center py-24 px-6">

      <p className="text-indigo-400 font-semibold mb-4">
        AI-POWERED EVENT MANAGEMENT
      </p>

      <h1 className="text-4xl md:text-6xl font-bold">
        Plan Smarter. Execute Better.
      </h1>

      <p className="text-gray-300 text-lg mt-6 max-w-2xl mx-auto">
        Manage event timelines, volunteer shifts,
        check-ins and AI-powered briefings
        in one powerful platform.
      </p>

      <Link href="/dashboard"
        className="inline-block mt-8 bg-indigo-600 hover:bg-indigo-500 px-8 py-4 rounded-xl font-semibold">
        Get Started
      </Link>

    </section>
  );
}
