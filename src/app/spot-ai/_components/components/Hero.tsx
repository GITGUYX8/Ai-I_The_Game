import { Button } from "@spot-ai/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { Brain, Zap, Trophy, User, Gamepad2 } from "lucide-react";

interface HeroProps {
  onNavigate: (view: "home" | "learn" | "game" | "leaderboard" | "profile") => void;
  completedLearning: boolean;
  userXP: number;
}

const Hero = ({ onNavigate, completedLearning, userXP }: HeroProps) => {
  const getRank = (xp: number) => {
    if (xp >= 20000) return "Guardian of Reality";
    if (xp >= 10000) return "Maze Master";
    if (xp >= 5000) return "Logic Explorer";
    if (xp >= 1000) return "Truth Seeker";
    return "AI Rookie";
  };

  return (
    <div className="min-h-screen flex flex-col relative z-10">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md bg-black/40 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/50 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <Brain className="w-8 h-8 text-primary relative z-10 animate-pulse-scale" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60 group-hover:from-primary group-hover:to-secondary transition-all duration-300">
              SPOT THE AI
            </h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-6 bg-white/5 px-6 py-2 rounded-full border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span className="text-sm text-muted-foreground uppercase tracking-wider text-[10px]">Rank</span>
                <span className="text-sm font-bold text-white shadow-glow">{getRank(userXP)}</span>
              </div>
              <div className="w-px h-4 bg-white/10" />
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground uppercase tracking-wider text-[10px]">XP</span>
                <span className="text-sm font-bold text-primary shadow-glow">{userXP}</span>
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate("profile")}
              className="hover:bg-white/10 hover:text-primary transition-all hover:scale-110 rounded-full w-10 h-10 border border-transparent hover:border-primary/50"
            >
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-6xl mx-auto text-center space-y-16">
          {/* Title */}
          <div className="space-y-6 animate-fade-in-up">
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/10 drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              THE MAZE OF TRUTH
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
              Learn to see through illusions. Race the machine. <span className="text-primary font-medium">Find what's real.</span>
            </p>
          </div>

          {/* Tagline */}
          <div className="py-2">
            <p className="text-lg text-primary/80 font-mono tracking-widest uppercase animate-pulse">
              "Two players enter. Only one finds what's real."
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card
              className="group relative overflow-hidden border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_50px_rgba(0,242,255,0.1)] cursor-pointer"
              onClick={() => onNavigate("learn")}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardHeader className="relative z-10">
                <CardTitle className="text-3xl font-bold text-white flex items-center justify-center gap-3 mb-2">
                  <Brain className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
                  Decode Reality
                </CardTitle>
                <CardDescription className="text-lg text-gray-400 group-hover:text-gray-300">
                  Master the art of detecting AI-generated content
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-sm text-gray-500 group-hover:text-primary/80 transition-colors font-mono">
                  6 interactive lessons • Sharpen your skills
                </p>
              </CardContent>
            </Card>

            <Card
              className="group relative overflow-hidden border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_50px_rgba(112,0,255,0.1)] cursor-pointer"
              onClick={() => onNavigate("game")}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardHeader className="relative z-10">
                <CardTitle className="text-3xl font-bold text-white flex items-center justify-center gap-3 mb-2">
                  <Gamepad2 className="w-8 h-8 text-secondary group-hover:rotate-12 transition-transform duration-300" />
                  Spit or Steal
                </CardTitle>
                <CardDescription className="text-lg text-gray-400 group-hover:text-gray-300">
                  Strategic multiplayer deception game
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-sm text-gray-500 group-hover:text-secondary/80 transition-colors font-mono">
                  PvP • Bluff • Deceive • Win
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Secondary Actions */}
          <div className="flex gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button
              variant="outline"
              size="lg"
              onClick={() => onNavigate("leaderboard")}
              className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-primary/50 hover:text-primary transition-all duration-300 px-8"
            >
              <Trophy className="w-5 h-5 mr-2" />
              View Leaderboard
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/40 backdrop-blur-md py-8 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-2 mb-4 opacity-50 hover:opacity-100 transition-opacity">
            <Brain className="w-4 h-4" />
            <span className="text-xs font-mono tracking-widest uppercase">Spot The AI</span>
          </div>
          <p className="text-sm text-gray-500">Race through lies. Discover the human touch.</p>
          <p className="text-xs text-gray-700 mt-4 font-mono">© 2024 Spot the AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Hero;
