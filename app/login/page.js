import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Login() {
  return (
    <main className="bg-slate-900 min-h-screen text-white">

      <Navbar />

      <section className="flex justify-center items-center min-h-[75vh] px-6 py-12">

        <div className="bg-slate-800 border border-slate-700 p-8 rounded-2xl w-full max-w-md">

          <h1 className="text-3xl font-bold text-center">
            Welcome Back
          </h1>

          <p className="text-gray-400 text-center mt-3 mb-8">
            Login to your EventCrew account
          </p>

          <label className="block mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full bg-slate-700 p-3 rounded-lg mb-5"
          />

          <label className="block mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full bg-slate-700 p-3 rounded-lg mb-6"
          />

          <button type="button" className="w-full bg-indigo-600 hover:bg-indigo-500 p-3 rounded-lg font-bold">
            Login
          </button>

          <p className="text-gray-400 text-center mt-6">
            Don't have an account?
            <span className="text-indigo-400"> Sign Up</span>
          </p>

        </div>

      </section>

      <Footer />

    </main>
  );
}
