import { useState } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { Card } from "@spot-ai/components/ui/card";
import { Compass, Trophy, CheckCircle, XCircle } from "lucide-react";

interface Stage6Props {
  onComplete: () => void;
}

const Stage6 = ({ onComplete }: Stage6Props) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: "Which is more likely to be AI-generated?",
      options: [
        "A tweet with perfect grammar, formal tone, and phrases like 'It is important to note that...'",
        "A tweet with typos, slang, and 'tbh idk but i think...'"
      ],
      correct: 0
    },
    {
      question: "What's a major red flag in AI-generated images?",
      options: [
        "Slight motion blur in the background",
        "Distorted hands with wrong number of fingers"
      ],
      correct: 1
    },
    {
      question: "Which video clip is more suspicious?",
      options: [
        "One with natural micro-expressions and irregular blinking",
        "One with perfectly synchronized lip movements and regular, robotic blinks"
      ],
      correct: 1
    },
    {
      question: "Which headline suggests misinformation?",
      options: [
        "'Study from MIT shows correlation between X and Y'",
        "'DOCTORS HATE THIS! Miracle cure they don't want you to know!!!'"
      ],
      correct: 1
    },
    {
      question: "What should you do when encountering suspicious content?",
      options: [
        "Share it immediately to warn others",
        "Verify the source, check for credible references, and think critically before sharing"
      ],
      correct: 1
    }
  ];

  const handleAnswer = (optionIndex: number) => {
    const isCorrect = optionIndex === questions[currentQuestion].correct;
    setAnswers([...answers, isCorrect]);
    
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 500);
    } else {
      setTimeout(() => setShowResult(true), 500);
    }
  };

  const score = answers.filter(a => a).length;
  const passed = score >= 4;

  if (showResult) {
    return (
      <div className="space-y-8">
        <Card className={`p-8 ${passed ? "neon-border bg-primary/10" : "border-secondary bg-secondary/10"}`}>
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              {passed ? (
                <Trophy className="w-24 h-24 text-primary animate-glow-pulse" />
              ) : (
                <Compass className="w-24 h-24 text-secondary" />
              )}
            </div>
            
            <div>
              <h3 className="text-4xl font-bold mb-2 neon-text">
                {passed ? "Truth Compass Earned!" : "Keep Learning"}
              </h3>
              <p className="text-2xl text-muted-foreground">
                Score: {score}/{questions.length}
              </p>
            </div>

            <div className="max-w-md mx-auto space-y-4">
              {passed ? (
                <>
                  <p className="text-lg">
                    🎉 Congratulations! You've mastered the fundamentals of AI content detection.
                  </p>
                  <div className="neon-border-magenta rounded-lg p-6 bg-card/50">
                    <h4 className="font-bold text-secondary mb-2">Badge Unlocked:</h4>
                    <p className="text-3xl mb-2">🧭</p>
                    <p className="text-sm text-muted-foreground">
                      Truth Compass - You can now navigate the Maze of Truth
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    You've earned <strong className="text-primary">+500 XP</strong> and unlocked the Maze of Truth game!
                  </p>
                </>
              ) : (
                <>
                  <p className="text-lg">
                    You need 4/5 correct to unlock the game. Review the lessons and try again!
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Take your time to understand each concept. The skills you learn here are crucial for the game.
                  </p>
                </>
              )}
            </div>

            <div className="flex gap-4 justify-center pt-4">
              {passed ? (
                <Button
                  onClick={onComplete}
                  size="lg"
                  className="neon-border-magenta bg-secondary/20 hover:bg-secondary/30"
                >
                  <Trophy className="w-5 h-5 mr-2" />
                  Complete Learning Mode
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    setCurrentQuestion(0);
                    setAnswers([]);
                    setShowResult(false);
                  }}
                  variant="outline"
                  className="neon-border"
                >
                  Retry Quiz
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="neon-border rounded-lg p-6 bg-card/50 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-4">
          <Compass className="w-8 h-8 text-primary animate-neon-pulse" />
          <h3 className="text-xl font-bold text-primary">Truth Compass - Final Quiz</h3>
        </div>
        <p className="text-muted-foreground">
          This is your final challenge. Answer at least 4 out of 5 questions correctly to earn your Truth Compass badge 
          and unlock the Maze of Truth game!
        </p>
      </div>

      <div className="neon-border-magenta rounded-lg p-8 bg-gradient-to-br from-secondary/5 to-primary/5">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{answers.filter(a => a).length} correct</span>
          </div>
          <div className="flex gap-2">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`flex-1 h-2 rounded-full transition-all ${
                  index < currentQuestion
                    ? answers[index]
                      ? "bg-primary shadow-neon-cyan"
                      : "bg-destructive"
                    : index === currentQuestion
                    ? "bg-secondary shadow-neon-magenta"
                    : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Question */}
        <div className="space-y-6">
          <h4 className="text-2xl font-bold">{questions[currentQuestion].question}</h4>
          
          <div className="space-y-4">
            {questions[currentQuestion].options.map((option, index) => (
              <Button
                key={index}
                variant="outline"
                className="w-full h-auto py-6 px-6 text-left neon-border hover:bg-primary/10 transition-all"
                onClick={() => handleAnswer(index)}
              >
                <span className="text-base">{option}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stage6;
