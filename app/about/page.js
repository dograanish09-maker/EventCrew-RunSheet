import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Card from "../components/Card";

export default function About() {
  return (
    <main className="bg-slate-900 min-h-screen text-white">

      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-16">

        <h1 className="text-4xl md:text-5xl font-bold text-center">
          About EventCrew
        </h1>

        <p className="text-gray-400 text-lg text-center mt-6">
          A smarter way to organize college festivals,
          manage volunteers and coordinate event activities.
        </p>

        <div className="mt-12 bg-slate-800 p-8 rounded-2xl">

          <h2 className="text-2xl font-bold mb-4 text-indigo-400">
            Our Mission
          </h2>

          <p className="text-gray-300 leading-relaxed">
            EventCrew RunSheet aims to simplify event
            management by bringing timelines, volunteer
            shifts, attendance and AI-assisted briefing
            management into one centralized platform.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

          <Card
            icon="🎯"
            title="Our Vision"
            description="Make event planning simple and efficient."
          />

          <Card
            icon="🤝"
            title="Team Collaboration"
            description="Keep organizers and volunteers connected."
          />

          <Card
            icon="🤖"
            title="AI Innovation"
            description="Transform briefing notes into structured tasks for manual review."
          />

        </div>

      </section>

      <Footer />

    </main>
  );
}
