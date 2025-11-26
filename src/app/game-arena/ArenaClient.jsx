"use client";

import Link from "next/link";

const ChallengeCard = ({ href, icon, title, description }) => (
  <Link
    href={href}
    className="block p-8 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white/5 dark:bg-gray-800/50 backdrop-blur-sm"
  >
    <div className="text-5xl mb-4" aria-hidden="true">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600 dark:text-gray-300">{description}</p>
  </Link>
);

export default function ArenaClient() {
  return (
    <>
      {/* This div could be for a particle background component */}
      <div id="particles-bg" className="fixed inset-0 -z-10"></div>

      <Link
        href="/"
        className="absolute top-4 left-4 px-4 py-2 border rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        &larr; Home
      </Link>

      <main
        className="flex flex-col items-center justify-center min-h-screen p-4 text-center"
        role="main"
      >
        <section className="max-w-4xl" aria-labelledby="lab-title">
          <h1 id="lab-title" className="text-5xl font-bold mb-4">
            Gaming Arena
          </h1>
          <p className="text-2xl mb-6">
            Play, learn, and level up your AI skills.
          </p>
          <p className="text-lg mb-12">
            Enter short, focused challenges that teach practical AI concepts
            through guided gameplay and real-world scenarios. Choose a challenge
            to begin.
          </p>
        </section>

        <section
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl"
          aria-label="Arena challenges"
        >
          <ChallengeCard href="https://truth-maze-spotter.vercel.app/" icon="🎯" title="Spot the AI" description="Decide whether content was created by a human or an AI — quick rounds, immediate feedback." />
          <ChallengeCard href="https://teami.netlify.app/prompt-battle" icon="⚔️" title="Prompt Battle" description="Practice and compete with prompt-writing exercises." />
          <ChallengeCard href="https://puzzeldue.netlify.app/" icon="🧩" title="Puzzle Lab" description="Logic and reasoning puzzles to sharpen your skills." />
        </section>
      </main>
    </>
  )};