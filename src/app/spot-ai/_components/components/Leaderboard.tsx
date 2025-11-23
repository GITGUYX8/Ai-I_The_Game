import { Button } from "@spot-ai/components/ui/button";
import { Card } from "@spot-ai/components/ui/card";
import { ArrowLeft, Trophy, Medal, Award } from "lucide-react";

interface LeaderboardProps {
  onBack: () => void;
}

const Leaderboard = ({ onBack }: LeaderboardProps) => {
  const leaderboardData = [
    { rank: 1, name: "CyberNinja", xp: 45230, title: "Guardian of Reality" },
    { rank: 2, name: "TruthSeeker", xp: 38140, title: "Guardian of Reality" },
    { rank: 3, name: "DigitalDetective", xp: 31890, title: "Guardian of Reality" },
    { rank: 4, name: "RealityCheck", xp: 24560, title: "Maze Master" },
    { rank: 5, name: "AIHunter", xp: 19870, title: "Maze Master" },
  ];

  const getRankIcon = (rank: number) => {
    switch(rank) {
      case 1: return <Trophy className="w-6 h-6 text-secondary" />;
      case 2: return <Medal className="w-6 h-6 text-primary" />;
      case 3: return <Award className="w-6 h-6 text-accent" />;
      default: return <span className="text-muted-foreground">#{rank}</span>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-primary/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={onBack}
            className="hover:bg-primary/10"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl font-bold neon-text">Global Leaderboard</h1>
          <div className="w-20" /> {/* Spacer for centering */}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-4">
            {leaderboardData.map((player, index) => (
              <Card
                key={player.rank}
                className={`p-6 transition-all hover:scale-[1.02] ${
                  player.rank <= 3
                    ? "neon-border-magenta bg-gradient-to-r from-secondary/10 to-primary/10"
                    : "neon-border bg-card/50"
                }`}
              >
                <div className="flex items-center gap-6">
                  <div className="flex-shrink-0 w-12 flex justify-center">
                    {getRankIcon(player.rank)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{player.name}</h3>
                    <p className="text-sm text-muted-foreground">{player.title}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{player.xp.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">XP</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Leaderboard;
