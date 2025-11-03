"use client";

import Link from "next/link";

export default function ArenaClient() {
  return (
    <>
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 -z-10"></div>

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center">
        <div className="text-2xl font-bold">
          <span className="text-cyan-400">AI</span>{" "}
          <span className="text-white">&</span>{" "}
          <span className="text-orange-400">I</span>
        </div>
        <div className="flex gap-4">
          <Link
            href="/"
            className="px-6 py-2 border border-gray-600 rounded-md hover:bg-gray-800 transition-colors text-white"
          >
            Home
          </Link>
          <Link
            href="/get-score"
            className="px-6 py-2 border border-gray-600 rounded-md hover:bg-gray-800 transition-colors text-white"
          >
            Get Score
          </Link>
        </div>
      </nav>

      <main className="flex flex-col items-center justify-center min-h-screen p-4 text-center pt-24">
        {/* VS Section with Floating Avatars */}
        <div className="relative mb-12">
          <div className="flex items-center justify-center gap-16">
            {/* AI Avatar (Orange) */}
            <div className="relative animate-float">
              <div className="w-40 h-40 rounded-full border-4 border-orange-500 bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-2xl shadow-orange-500/50 relative overflow-hidden">
                {/* Shine effect */}
                <div className="absolute top-4 left-8 w-12 h-12 bg-white/80 rounded-full blur-xl"></div>
                <div className="absolute bottom-8 right-8 w-20 h-20 bg-orange-300 rounded-full"></div>
              </div>
            </div>

            {/* VS Text */}
            <div className="text-6xl font-bold text-cyan-400 z-10">vs</div>

            {/* Human Avatar (Cyan) */}
            <div className="relative animate-float-delayed">
              <div className="w-40 h-40 rounded-full border-4 border-cyan-400 bg-gradient-to-br from-cyan-300 to-cyan-500 flex items-center justify-center shadow-2xl shadow-cyan-500/50 relative overflow-hidden">
                {/* Shine effect */}
                <div className="absolute top-4 left-8 w-12 h-12 bg-white/80 rounded-full blur-xl"></div>
                <div className="absolute bottom-8 right-8 w-20 h-20 bg-gray-900 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Title Section */}
        <section className="max-w-4xl mb-16">
          <h1 className="text-5xl font-bold mb-6 text-white">
            Learn AI. Understand AI.{" "}
            <span className="text-cyan-400">Spot AI.</span>
          </h1>
          <h2 className="text-3xl mb-8 text-cyan-400">
            Find the Human in the Machine
          </h2>
          <div className="w-16 h-1 bg-cyan-400 mx-auto mb-8"></div>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Welcome to your essential playground for mastering artificial
            intelligence. Through interactive games and real-world challenges,
            you'll learn to spot AI's influence, understand its logic, and use
            its power with confidence in your everyday life.
          </p>
        </section>

        {/* Enter Arena Button */}
        <section className="w-full max-w-2xl">
          <Link
            href="/game-arena"
            className="block bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-2xl p-12 shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
          >
            <div className="text-6xl mb-6">🎮</div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              ENTER ARENA
            </h3>
            <p className="text-gray-800 mb-2 font-medium">
              Gamified learning process — level up with hands-on AI challenges
            </p>
            <p className="text-gray-800 font-medium">
              Learn AI through guided, high-level experiences
            </p>
          </Link>
        </section>
      </main>

      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite;
          animation-delay: 0.5s;
        }
      `}</style>
    </>
  );
}