import { Button } from "@spot-ai/components/ui/button";
import { Card } from "@spot-ai/components/ui/card";
import { Progress } from "@spot-ai/components/ui/progress";
import { ArrowLeft, Trophy, Compass, Brain, Zap } from "lucide-react";

interface ProfileProps {
  userXP: number;
  onBack: () => void;
}

const Profile = ({ userXP, onBack }: ProfileProps) => {
  const ranks = [
    { title: "AI Rookie", min: 0, max: 999, color: "text-muted-foreground" },
    { title: "Truth Seeker", min: 1000, max: 4999, color: "text-primary" },
    { title: "Logic Explorer", min: 5000, max: 9999, color: "text-primary" },
    { title: "Maze Master", min: 10000, max: 19999, color: "text-secondary" },
    { title: "Guardian of Reality", min: 20000, max: Infinity, color: "text-secondary neon-text-magenta" },
  ];

  const currentRank = ranks.find(r => userXP >= r.min && userXP <= r.max) || ranks[0];
  const nextRank = ranks[ranks.findIndex(r => r.title === currentRank.title) + 1];
  const progress = nextRank ? ((userXP - currentRank.min) / (nextRank.min - currentRank.min)) * 100 : 100;

  const badges = [
    { icon: Compass, name: "Truth Compass", earned: userXP >= 500, description: "Completed Learning Mode" },
    { icon: Brain, name: "AI Detective", earned: userXP >= 1000, description: "Reached Truth Seeker rank" },
    { icon: Zap, name: "Speed Runner", earned: false, description: "Win a maze in under 2 minutes" },
    { icon: Trophy, name: "Champion", earned: false, description: "Top 10 on leaderboard" },
  ];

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
          <h1 className="text-2xl font-bold neon-text">Player Profile</h1>
          <div className="w-20" />
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4">
        <div className="container mx-auto max-w-4xl space-y-6">
          {/* Rank Card */}
          <Card className="neon-border p-8 bg-gradient-to-br from-card/50 to-card/30">
            <div className="text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 mx-auto flex items-center justify-center neon-border-magenta">
                <Trophy className="w-12 h-12 text-primary animate-neon-pulse" />
              </div>
              <div>
                <h2 className={`text-4xl font-bold ${currentRank.color}`}>
                  {currentRank.title}
                </h2>
                <p className="text-xl text-muted-foreground mt-2">
                  {userXP.toLocaleString()} XP
                </p>
              </div>
              {nextRank && (
                <div className="max-w-md mx-auto">
                  <div className="flex justify-between text-sm text-muted-foreground mb-2">
                    <span>Progress to {nextRank.title}</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    {nextRank.min - userXP} XP until next rank
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Badges Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4 neon-text">Badges & Achievements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {badges.map((badge, index) => (
                <Card
                  key={index}
                  className={`p-6 ${
                    badge.earned
                      ? "neon-border bg-primary/10"
                      : "border-muted bg-card/30 opacity-50"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <badge.icon className={`w-8 h-8 flex-shrink-0 ${badge.earned ? "text-primary" : "text-muted-foreground"}`} />
                    <div>
                      <h4 className="font-bold mb-1">{badge.name}</h4>
                      <p className="text-sm text-muted-foreground">{badge.description}</p>
                      {badge.earned && (
                        <p className="text-xs text-primary mt-2">✓ Unlocked</p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <Card className="neon-border-magenta p-6 bg-card/50">
            <h3 className="text-xl font-bold mb-4 text-secondary">Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">1</p>
                <p className="text-sm text-muted-foreground">Learning Completed</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-secondary">0</p>
                <p className="text-sm text-muted-foreground">Mazes Won</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-accent">-</p>
                <p className="text-sm text-muted-foreground">Best Time</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">{userXP}</p>
                <p className="text-sm text-muted-foreground">Total XP</p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Profile;
