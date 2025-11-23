import { useState } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { Card } from "@spot-ai/components/ui/card";
import { AlertTriangle, Shield, CheckCircle } from "lucide-react";

interface Stage5Props {
  onComplete: () => void;
}

type PostCategory = "safe" | "risky" | null;

interface Post {
  id: number;
  content: string;
  correctCategory: PostCategory;
  explanation: string;
}

const Stage5 = ({ onComplete }: Stage5Props) => {
  const [categorized, setCategorized] = useState<Record<number, PostCategory>>({});
  const [showResult, setShowResult] = useState(false);

  const posts: Post[] = [
    {
      id: 1,
      content: "New study from Harvard Medical School shows benefits of daily exercise.",
      correctCategory: "safe",
      explanation: "Credible source, factual claim that can be verified"
    },
    {
      id: 2,
      content: "BREAKING: Celebrity admits to scandal! Click here for shocking details!!!",
      correctCategory: "risky",
      explanation: "Sensational language, urgency tactics, vague claims without credible source"
    },
    {
      id: 3,
      content: "This miracle cure has been hidden by big pharma! Share before it's deleted!",
      correctCategory: "risky",
      explanation: "Conspiracy theory framing, urgent call to action, unverified medical claims"
    },
    {
      id: 4,
      content: "Local community center announces free coding classes for teens starting next month.",
      correctCategory: "safe",
      explanation: "Straightforward announcement, verifiable information, no manipulation tactics"
    },
    {
      id: 5,
      content: "Scientists HATE this one weird trick! 1000s of people are using it RIGHT NOW!",
      correctCategory: "risky",
      explanation: "Clickbait language, appeal to popularity, vague unverified claims"
    },
    {
      id: 6,
      content: "Climate report from NOAA indicates warming trends continue as projected.",
      correctCategory: "safe",
      explanation: "Official government source, specific factual information, neutral tone"
    }
  ];

  const handleDrop = (postId: number, category: PostCategory) => {
    setCategorized({ ...categorized, [postId]: category });
  };

  const handleCheck = () => {
    setShowResult(true);
  };

  const allCategorized = posts.every(post => categorized[post.id] !== undefined && categorized[post.id] !== null);
  const correctCount = posts.filter(post => categorized[post.id] === post.correctCategory).length;
  const isPerfect = correctCount === posts.length;

  return (
    <div className="space-y-8">
      <div className="neon-border rounded-lg p-6 bg-card/50 backdrop-blur-sm">
        <h3 className="text-xl font-bold mb-4 text-primary">Manipulation & Misinformation Detection</h3>
        <div className="space-y-4 text-muted-foreground">
          <p>AI and deepfakes enable rapid spread of misinformation. Learn to spot manipulation tactics:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="font-bold text-secondary flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Risky Content Red Flags:
              </h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Sensational headlines (ALL CAPS, !!!)</li>
                <li>Emotional manipulation tactics</li>
                <li>Urgency ("Share NOW!", "Before it's deleted!")</li>
                <li>Vague or missing sources</li>
                <li>Too good/bad to be true claims</li>
                <li>Conspiracy framing</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-primary flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Safe Content Markers:
              </h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Credible, named sources</li>
                <li>Neutral, factual language</li>
                <li>Verifiable information</li>
                <li>Transparent about uncertainty</li>
                <li>No urgent call-to-action</li>
                <li>Balanced perspective</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <p className="text-center text-lg">
          <strong className="text-foreground">Task:</strong> Drag each post to the appropriate category
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Safe Category Drop Zone */}
          <div className="space-y-4">
            <div className="neon-border rounded-lg p-4 bg-primary/5 text-center">
              <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
              <h4 className="font-bold text-primary">Safe Content</h4>
              <p className="text-xs text-muted-foreground">Credible & Verifiable</p>
            </div>
          </div>

          {/* Risky Category Drop Zone */}
          <div className="space-y-4">
            <div className="neon-border-magenta rounded-lg p-4 bg-secondary/5 text-center">
              <AlertTriangle className="w-8 h-8 text-secondary mx-auto mb-2" />
              <h4 className="font-bold text-secondary">Risky Content</h4>
              <p className="text-xs text-muted-foreground">Manipulative or Unverified</p>
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 gap-4">
          {posts.map((post) => (
            <Card
              key={post.id}
              className={`p-4 ${
                showResult
                  ? categorized[post.id] === post.correctCategory
                    ? "neon-border bg-primary/10"
                    : "border-destructive bg-destructive/10"
                  : categorized[post.id]
                  ? categorized[post.id] === "safe"
                    ? "border-primary bg-primary/5"
                    : "border-secondary bg-secondary/5"
                  : "border-muted"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm flex-1">{post.content}</p>
                <div className="flex gap-2 flex-shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDrop(post.id, "safe")}
                    className={categorized[post.id] === "safe" ? "neon-border" : ""}
                    disabled={showResult}
                  >
                    <Shield className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDrop(post.id, "risky")}
                    className={categorized[post.id] === "risky" ? "neon-border-magenta" : ""}
                    disabled={showResult}
                  >
                    <AlertTriangle className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              {showResult && (
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    <strong>Why:</strong> {post.explanation}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>

        {showResult && (
          <Card className={`p-6 ${isPerfect ? "neon-border bg-primary/10" : "border-secondary bg-secondary/10"}`}>
            <div className="flex items-start gap-3">
              <CheckCircle className={`w-8 h-8 flex-shrink-0 ${isPerfect ? "text-primary" : "text-secondary"}`} />
              <div>
                <p className="font-bold text-lg mb-2">
                  Score: {correctCount}/{posts.length} correct
                </p>
                <p className="text-sm text-muted-foreground">
                  {isPerfect
                    ? "Perfect! You have a sharp eye for detecting manipulation and misinformation."
                    : "Review the explanations above to understand the manipulation tactics used."
                  }
                </p>
              </div>
            </div>
          </Card>
        )}

        <div className="flex gap-4">
          {!showResult ? (
            <Button
              onClick={handleCheck}
              disabled={!allCategorized}
              className="neon-border"
            >
              Check Answers
            </Button>
          ) : correctCount >= posts.length - 1 ? (
            <Button
              onClick={onComplete}
              className="neon-border-magenta bg-secondary/20 hover:bg-secondary/30"
            >
              Continue to Final Stage
            </Button>
          ) : (
            <Button
              onClick={() => {
                setShowResult(false);
                setCategorized({});
              }}
              variant="outline"
              className="neon-border"
            >
              Try Again
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Stage5;
