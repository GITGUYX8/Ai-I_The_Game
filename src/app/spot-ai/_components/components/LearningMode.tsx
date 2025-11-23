import { useState } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { ChevronLeft, ChevronRight, Check, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import Stage1 from "@spot-ai/components/learning/Stage1";
import Stage2 from "@spot-ai/components/learning/Stage2";
import Stage3 from "@spot-ai/components/learning/Stage3";
import Stage4 from "@spot-ai/components/learning/Stage4";
import Stage5 from "@spot-ai/components/learning/Stage5";
import Stage6 from "@spot-ai/components/learning/Stage6";

interface LearningModeProps {
  onComplete: () => void;
  onBack: () => void;
}

const LearningMode = ({ onComplete, onBack }: LearningModeProps) => {
  const [currentStage, setCurrentStage] = useState(0);
  const [completedStages, setCompletedStages] = useState<boolean[]>(Array(6).fill(false));

  const stages = [
    { title: "What Is AI Generation?", component: Stage1 },
    { title: "AI Text Patterns", component: Stage2 },
    { title: "AI Image Clues", component: Stage3 },
    { title: "AI Video Tells", component: Stage4 },
    { title: "Manipulation & Bias", component: Stage5 },
    { title: "Truth Compass", component: Stage6 },
  ];

  const handleStageComplete = () => {
    const newCompleted = [...completedStages];
    newCompleted[currentStage] = true;
    setCompletedStages(newCompleted);
    
    toast.success("Stage completed! +50 XP", {
      description: "Keep going to unlock the game!"
    });

    if (currentStage < stages.length - 1) {
      setCurrentStage(currentStage + 1);
    } else {
      // All stages completed
      toast.success("Learning Complete! +500 XP", {
        description: "You've unlocked the Maze of Truth!"
      });
      setTimeout(() => onComplete(), 1500);
    }
  };

  const CurrentStageComponent = stages[currentStage].component;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-primary/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={onBack}
              className="hover:bg-primary/10"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl font-bold neon-text">Decode Reality</h1>
            <div className="text-sm text-muted-foreground">
              Stage {currentStage + 1} / {stages.length}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 flex gap-2">
            {stages.map((_, index) => (
              <div
                key={index}
                className={`flex-1 h-2 rounded-full transition-all ${
                  completedStages[index]
                    ? "bg-primary shadow-neon-cyan"
                    : index === currentStage
                    ? "bg-secondary shadow-neon-magenta"
                    : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </header>

      {/* Stage Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 neon-text">
              {stages[currentStage].title}
            </h2>
            <CurrentStageComponent onComplete={handleStageComplete} />
          </div>
        </div>
      </main>

      {/* Navigation Footer */}
      <footer className="border-t border-primary/30 backdrop-blur-sm py-4">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={() => setCurrentStage(Math.max(0, currentStage - 1))}
              disabled={currentStage === 0}
              className="neon-border"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              Previous
            </Button>

            <div className="flex gap-2">
              {completedStages[currentStage] && (
                <Check className="w-6 h-6 text-primary" />
              )}
            </div>

            <Button
              variant="outline"
              onClick={() => setCurrentStage(Math.min(stages.length - 1, currentStage + 1))}
              disabled={currentStage === stages.length - 1}
              className="neon-border-magenta"
            >
              Next
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LearningMode;
