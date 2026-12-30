import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-slate-900 min-h-screen">
      <Navbar />

      <Hero />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-10">
          Powerful Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <Card
            icon="📅"
            title="Event Timeline"
            description="Create and organize event schedules."
          />

          <Card
            icon="👥"
            title="Volunteer Management"
            description="Assign shifts and manage your team."
          />

          <Card
            icon="✅"
            title="Smart Check-ins"
            description="Track volunteer attendance."
          />

          <Card
            icon="🤖"
            title="AI Briefing Assistant"
            description="Convert briefing notes into tasks for manual review."
          />

        </div>
      </section>

      <Footer />
    </main>
  );
}
