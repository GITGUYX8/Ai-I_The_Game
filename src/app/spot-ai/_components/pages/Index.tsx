import { useState } from "react";
import Hero from "@spot-ai/components/Hero";
import LearningMode from "@spot-ai/components/LearningMode";
import GameMode from "@spot-ai/components/GameMode";
import Leaderboard from "@spot-ai/components/Leaderboard";
import Profile from "@spot-ai/components/Profile";

type View = "home" | "learn" | "game" | "leaderboard" | "profile";

const Index = () => {
  const [currentView, setCurrentView] = useState<View>("home");
  const [userXP, setUserXP] = useState(0);
  const [completedLearning, setCompletedLearning] = useState(false);

  const handleLearningComplete = () => {
    setCompletedLearning(true);
    setUserXP(prev => prev + 500);
  };

  const handleGameComplete = (score: number) => {
    setUserXP(prev => prev + score);
  };

  return (
    <div className="min-h-screen bg-background dotted-pattern relative overflow-hidden">
      {/* Animated background effects - Playful floating orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10">
        {currentView === "home" && (
          <Hero 
            onNavigate={setCurrentView} 
            completedLearning={completedLearning}
            userXP={userXP}
          />
        )}
        {currentView === "learn" && (
          <LearningMode 
            onComplete={handleLearningComplete}
            onBack={() => setCurrentView("home")}
          />
        )}
        {currentView === "game" && (
          <GameMode 
            onComplete={handleGameComplete}
            onBack={() => setCurrentView("home")}
          />
        )}
        {currentView === "leaderboard" && (
          <Leaderboard onBack={() => setCurrentView("home")} />
        )}
        {currentView === "profile" && (
          <Profile 
            userXP={userXP}
            onBack={() => setCurrentView("home")}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
