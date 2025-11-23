"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Gamepad2, Brain, Zap, Trophy, Users, Sparkles } from "lucide-react";

const ChallengeCard = ({ href, icon: Icon, title, description, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -10, scale: 1.02 }}
    className="group relative"
  >
    <Link href={href} className="block h-full">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div
        className="relative h-full p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md overflow-hidden transition-all duration-300 group-hover:border-white/20 group-hover:shadow-[0_0_30px_rgba(0,0,0,0.5)]"
        style={{
          boxShadow: `0 0 0 1px rgba(255,255,255,0.05), inset 0 0 20px ${color}10`
        }}
      >
        {/* Hover Glow Effect */}
        <div
          className="absolute -right-20 -top-20 w-64 h-64 rounded-full blur-[100px] opacity-0 group-hover:opacity-20 transition-opacity duration-500"
          style={{ background: color }}
        />

        <div className="relative z-10 flex flex-col h-full">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
            style={{
              background: `linear-gradient(135deg, ${color}, ${color}88)`,
              boxShadow: `0 10px 20px -5px ${color}66`
            }}
          >
            <Icon size={32} strokeWidth={2} />
          </div>

          <h3 className="text-3xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
            {title}
          </h3>

          <p className="text-gray-400 text-lg leading-relaxed mb-6 flex-grow group-hover:text-gray-300 transition-colors">
            {description}
          </p>

          <div className="flex items-center text-sm font-medium text-white/50 group-hover:text-white transition-colors">
            <span className="flex items-center gap-2">
              <Sparkles size={16} style={{ color }} />
              <span>Play Now</span>
            </span>
            <div className="ml-auto w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              →
            </div>
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default function ArenaClient() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden selection:bg-cyan-500/30">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] animate-pulse-glow" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[128px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
      </div>

      <nav className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-50">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm transition-all hover:scale-105"
        >
          <span className="text-xl">←</span>
          <span className="font-medium">Exit Arena</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-white/10 backdrop-blur-sm flex items-center gap-2">
            <Trophy size={16} className="text-yellow-500" />
            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              Level 1
            </span>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 pt-32 pb-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/50 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              AI ARENA
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            Enter the simulation. Master the machines. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-bold">
              Choose your battleground.
            </span>
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <ChallengeCard
            href="/spot-ai"
            icon={Users}
            title="Spot the AI"
            description="Detect the imposter. Distinguish between human soul and machine logic in this high-stakes Turing test."
            color="#00f2ff"
            delay={0.3}
          />
          <ChallengeCard
            href="/prompt-battle"
            icon={Zap}
            title="Prompt Battle"
            description="Wield words as weapons. Compete in real-time to generate the ultimate image generation prompts."
            color="#7000ff"
            delay={0.4}
          />
          <ChallengeCard
            href="/puzzle-lab"
            icon={Brain}
            title="Puzzle Lab"
            description="Crack the code. Solve complex logic puzzles designed to test your reasoning against the machine."
            color="#ff0055"
            delay={0.5}
          />
        </div>
      </main>
    </div>
  );
}