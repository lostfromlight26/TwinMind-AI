import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">

      <section className="text-center py-20 px-6">
        <div
  className="
  absolute
  top-0
  left-0
  w-full
  h-full
  bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.15),transparent_60%)]
  pointer-events-none
"
/>
        <h1 className="text-7xl font-bold text-white">
          TwinMind <span className="text-cyan-400">AI</span>
        </h1>

        <p className="mt-6 text-xl text-white-600">
          Autonomous Academic Digital Twin Platform
        </p>

        <p className="mt-3 text-white-500">
          Predict. Analyze. Learn. Improve.
        </p>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-10 pb-20">

        <Link href="/assistant">
          <div className="
bg-white/10
backdrop-blur-xl
border border-cyan-400/20
p-8
rounded-3xl
shadow-[0_0_25px_rgba(59,130,246,0.3)]
hover:scale-105
transition-all
duration-300
">
            <h2 className="text-2xl font-bold">
              🤖 AI Assistant
            </h2>

            <p className="mt-3 text-cyan-600">
              Ask anything about academics.
            </p>
          </div>
        </Link>

        <Link href="/dashboard">
          <div className="
bg-white/10
backdrop-blur-xl
border border-cyan-400/20
p-8
rounded-3xl
shadow-[0_0_25px_rgba(59,130,246,0.3)]
hover:scale-105
transition-all
duration-300
">
            <h2 className="text-2xl font-bold">
              📊 Dashboard
            </h2>

            <p className="mt-3 text-cyan-600">
              View academic analytics.
            </p>
          </div>
        </Link>

        <Link href="/simulator">
          <div className="
bg-white/10
backdrop-blur-xl
border border-cyan-400/20
p-8
rounded-3xl
shadow-[0_0_25px_rgba(59,130,246,0.3)]
hover:scale-105
transition-all
duration-300
">
            <h2 className="text-2xl font-bold">
              🧠 Simulator
            </h2>

            <p className="mt-3 text-cyan-600">
              Predict future CGPA outcomes.
            </p>
          </div>
        </Link>

        <Link href="/pdf-chat">
          <div className="
bg-white/10
backdrop-blur-xl
border border-cyan-400/20
p-8
rounded-3xl
shadow-[0_0_25px_rgba(59,130,246,0.3)]
hover:scale-105
transition-all
duration-300
">
            <h2 className="text-2xl font-bold">
              📄 PDF Chat
            </h2>

            <p className="mt-3 text-cyan-600">
              Upload notes and ask questions.
            </p>
          </div>
        </Link>

      </section>

    </main>
  );
}