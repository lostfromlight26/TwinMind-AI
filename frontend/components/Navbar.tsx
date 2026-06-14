import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      className="
      bg-slate-950/80
      backdrop-blur-lg
      border-b
      border-cyan-500/20
      px-8
      py-4
      flex
      items-center
      gap-8
      text-white
    "
    >
      <h1 className="font-bold text-cyan-400 text-xl">
        TwinMind AI
      </h1>

      <Link href="/">🏠 Home</Link>
      <Link href="/assistant">🤖 Assistant</Link>
      <Link href="/dashboard">📊 Dashboard</Link>
      <Link href="/simulator">🧠 Simulator</Link>
      <Link href="/pdf-chat">📄 PDF Chat</Link>
    </nav>
  );
}