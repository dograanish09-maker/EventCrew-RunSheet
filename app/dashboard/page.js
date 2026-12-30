import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Card from "../components/Card";

export default function Dashboard() {
  return (
    <main className="bg-slate-900 min-h-screen text-white">

      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-3">
          Event Dashboard
        </h1>

        <p className="text-gray-400 mb-10">
          Welcome to your EventCrew management workspace.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <Card icon="📅" title="12 Events"
            description="Total scheduled events" />

          <Card icon="👥" title="48 Volunteers"
            description="Registered team members" />

          <Card icon="✅" title="36 Check-ins"
            description="Completed volunteer check-ins" />

          <Card icon="🤖" title="5 Briefings"
            description="Briefings awaiting review" />

        </div>

        <div className="mt-12 bg-slate-800 rounded-2xl p-6">

          <h2 className="text-2xl font-bold mb-6">
            Upcoming Event Timeline
          </h2>

          <div className="space-y-4">

            <div className="bg-slate-700 p-4 rounded-xl">
              09:00 AM — Team Briefing
            </div>

            <div className="bg-slate-700 p-4 rounded-xl">
              10:00 AM — Volunteer Check-in
            </div>

            <div className="bg-slate-700 p-4 rounded-xl">
              11:00 AM — Stage Preparation
            </div>

            <div className="bg-slate-700 p-4 rounded-xl">
              12:00 PM — Event Opening
            </div>

          </div>
        </div>

      </section>

      <Footer />

    </main>
  );
}
