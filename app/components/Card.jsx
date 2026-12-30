
export default function Card({ icon, title, description }) {
  return (
    <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl hover:border-indigo-500 hover:-translate-y-2 transition-all duration-300">

      <div className="text-4xl mb-4">
        {icon}
      </div>

      <h2 className="text-xl font-bold text-white mb-3">
        {title}
      </h2>

      <p className="text-gray-400">
        {description}
      </p>

    </div>
  );
}
