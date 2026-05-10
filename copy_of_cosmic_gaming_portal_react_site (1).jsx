import { useState } from "react";

export default function CosmicGamingPortal() {
  const [customBackground, setCustomBackground] = useState("");
  return (
    <div
      className="min-h-screen bg-black text-white overflow-hidden relative font-sans bg-cover bg-center"
      style={{
        backgroundImage: customBackground
          ? `url(${customBackground})`
          : "none",
      }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />

        {/* Stars */}
        {Array.from({ length: 80 }).map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-80 animate-pulse"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 5 + 2}s`,
            }}
          />
        ))}

        {/* Constellation Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <line x1="10%" y1="20%" x2="20%" y2="30%" stroke="white" />
          <line x1="20%" y1="30%" x2="35%" y2="15%" stroke="white" />
          <line x1="70%" y1="50%" x2="80%" y2="60%" stroke="white" />
          <line x1="80%" y1="60%" x2="90%" y2="45%" stroke="white" />
        </svg>
      </div>

      {/* Background Customizer */}
      <div className="absolute top-6 left-6 z-30 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-4 shadow-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50 mb-2">
          Custom Background
        </p>

        <input
          type="text"
          placeholder="Paste image URL..."
          value={customBackground}
          onChange={(e) => setCustomBackground(e.target.value)}
          className="w-64 px-4 py-2 rounded-xl bg-white/10 border border-white/10 outline-none text-sm"
        />
      </div>

      {/* Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6 backdrop-blur-md border-b border-white/10 bg-white/5">
        <div>
          <h1 className="text-3xl font-black tracking-[0.25em] uppercase">
            BEQUZAR
          </h1>
          <p className="text-white/50 text-sm tracking-widest">
            Cosmic Gaming Portal
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button className="px-4 py-2 rounded-2xl bg-white/10 hover:bg-white/20 transition border border-white/10">
            Dashboard
          </button>
          <button className="px-4 py-2 rounded-2xl bg-white/10 hover:bg-white/20 transition border border-white/10">
            Community
          </button>

          {/* Avatar */}
          <div className="w-14 h-14 rounded-full border border-white/20 bg-gradient-to-br from-white/20 to-blue-400/20 flex items-center justify-center text-xl font-bold shadow-2xl">
            B
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center min-h-[80vh] px-6">
        {/* Tesseract Cube */}
        <div className="relative w-64 h-64 mb-10 animate-spin-slow">
          <div className="absolute inset-0 border border-white/40 rotate-0" />
          <div className="absolute inset-6 border border-blue-400/50 rotate-12" />
          <div className="absolute inset-12 border border-white/30 rotate-45" />
          <div className="absolute inset-16 border border-blue-300/40 -rotate-12" />
        </div>

        <h2 className="text-6xl md:text-8xl font-black uppercase tracking-[0.2em] mb-6">
          ENTER THE
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-400">
            COSMOS
          </span>
        </h2>

        <p className="max-w-2xl text-white/60 text-lg leading-relaxed mb-10">
          Futuristic gaming portal with cosmic visuals, constellation systems,
          planets, animated cube effects, and a modern webcore-inspired UI.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <button className="px-8 py-4 rounded-2xl bg-white text-black font-bold hover:scale-105 transition-transform shadow-2xl">
            Launch Portal
          </button>

          <button className="px-8 py-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition backdrop-blur-md">
            Explore
          </button>
        </div>
      </section>

      {/* Planets Section */}
      <section className="relative z-10 grid md:grid-cols-3 gap-8 px-8 pb-24">
        {[
          "Nebula Arena",
          "Void Nexus",
          "Orbit Station",
        ].map((planet, index) => (
          <div
            key={planet}
            className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-gradient-to-br from-white/20 to-blue-400/30 blur-sm" />

            <div className="w-20 h-20 rounded-full border border-white/20 bg-gradient-to-br from-blue-500/20 to-white/10 mb-6" />

            <h3 className="text-2xl font-bold tracking-wide mb-3">
              {planet}
            </h3>

            <p className="text-white/60 leading-relaxed">
              Explore futuristic game hubs with animated cosmic visuals and
              immersive web experiences.
            </p>

            <button className="mt-6 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition border border-white/10">
              Open Hub
            </button>
          </div>
        ))}
      </section>

      {/* Admin Panel Mockup */}
      <section className="relative z-10 px-8 pb-24">
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
          <h2 className="text-4xl font-black uppercase mb-6 tracking-widest">
            Admin Controls
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-black/40 border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-3">Visitor System</h3>
              <p className="text-white/60 text-sm">
                Add secure sign-in with email authentication using Firebase,
                Clerk, or Supabase.
              </p>
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-3">Moderation</h3>
              <p className="text-white/60 text-sm">
                Add role permissions, mute controls, and account management.
              </p>
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-3">Analytics</h3>
              <p className="text-white/60 text-sm">
                Track visitors safely using privacy-friendly analytics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-white/40 text-sm backdrop-blur-md bg-white/5">
        BEQUZAR • COSMIC GAMING NETWORK • 2026
      </footer>

      <style>{`
        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin-slow {
          animation: spinSlow 16s linear infinite;
        }
      `}</style>
    </div>
  );
}
