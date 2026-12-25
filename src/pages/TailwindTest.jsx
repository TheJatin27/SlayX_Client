export default function TailwindTest() {
  return (
    <div className="min-h-screen bg-[#08090d] flex items-center justify-center">

      <div className="p-12 rounded-3xl border border-purple-500 bg-purple-500/10 text-center">

        <h1 className="text-6xl font-black text-purple-500">
          SLAYX.
        </h1>

        <p className="mt-4 text-xl text-white">
          Tailwind is working 🔥
        </p>

        <button className="mt-6 rounded-full bg-purple-500 px-8 py-3 font-bold text-white hover:bg-blue-500 transition-all duration-300">
          Test Button
        </button>

      </div>
    </div>
  );
}