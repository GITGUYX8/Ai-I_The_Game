import { useState } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { Card } from "@spot-ai/components/ui/card";
import { Eye, CheckCircle, XCircle } from "lucide-react";

interface Stage3Props {
  onComplete: () => void;
}

const Stage3 = ({ onComplete }: Stage3Props) => {
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  const correctIssues = ["hands", "lighting", "symmetry"];
  
  const issues = [
    { id: "hands", label: "Distorted Hands", correct: true },
    { id: "lighting", label: "Inconsistent Lighting", correct: true },
    { id: "symmetry", label: "Unnatural Symmetry", correct: true },
    { id: "grain", label: "Photo Grain", correct: false },
    { id: "blur", label: "Motion Blur", correct: false },
  ];

  const handleIssueToggle = (id: string) => {
    if (selectedIssues.includes(id)) {
      setSelectedIssues(selectedIssues.filter(i => i !== id));
    } else {
      setSelectedIssues([...selectedIssues, id]);
    }
  };

  const handleCheck = () => {
    setShowResult(true);
  };

  const score = selectedIssues.filter(id => correctIssues.includes(id)).length;
  const hasWrongSelections = selectedIssues.some(id => !correctIssues.includes(id));

  return (
    <div className="space-y-8">
      <div className="neon-border rounded-lg p-6 bg-card/50 backdrop-blur-sm">
        <h3 className="text-xl font-bold mb-4 text-primary">AI Image Detection Clues</h3>
        <div className="space-y-4 text-muted-foreground">
          <p>AI-generated images often contain subtle tells:</p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li><strong className="text-foreground">Hands & Fingers:</strong> Often distorted, extra/missing fingers, unnatural poses</li>
            <li><strong className="text-foreground">Lighting:</strong> Inconsistent shadows, impossible light sources</li>
            <li><strong className="text-foreground">Symmetry:</strong> Too perfect or strangely asymmetric faces/objects</li>
            <li><strong className="text-foreground">Text:</strong> Gibberish or warped letters in signs/labels</li>
            <li><strong className="text-foreground">Background:</strong> Blurry or nonsensical details that don't make logical sense</li>
          </ul>
        </div>
      </div>

      <div className="space-y-6">
        <div className="neon-border-magenta rounded-lg p-8 bg-gradient-to-br from-secondary/5 to-primary/5">
          <div className="flex items-center gap-3 mb-4">
            <Eye className="w-6 h-6 text-secondary" />
            <h4 className="font-bold text-lg">Analyze This AI-Generated Image</h4>
          </div>
          
          {/* Placeholder for AI image - in production would be actual AI-generated image */}
          <div className="aspect-video rounded-lg bg-gradient-to-br from-muted to-background border border-primary/30 flex items-center justify-center mb-6">
            <p className="text-muted-foreground text-sm text-center px-4">
              [AI-Generated Portrait Image]<br/>
              <span className="text-xs">Look carefully at the details</span>
            </p>
          </div>

          <p className="text-sm text-muted-foreground mb-4">
            <strong className="text-foreground">Task:</strong> Select the 3 telltale signs that this image was AI-generated:
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {issues.map((issue) => (
              <Button
                key={issue.id}
                variant="outline"
                onClick={() => handleIssueToggle(issue.id)}
                className={`h-auto py-4 transition-all ${
                  selectedIssues.includes(issue.id)
                    ? "neon-border-magenta bg-secondary/20"
                    : "border-muted hover:border-primary"
                }`}
              >
                {issue.label}
              </Button>
            ))}
          </div>
        </div>

        {showResult && (
          <Card className={`p-6 ${score === 3 && !hasWrongSelections ? "neon-border bg-primary/10" : "border-secondary bg-secondary/10"}`}>
            <div className="flex items-start gap-3">
              {score === 3 && !hasWrongSelections ? (
                <CheckCircle className="w-8 h-8 text-primary flex-shrink-0" />
              ) : (
                <XCircle className="w-8 h-8 text-secondary flex-shrink-0" />
              )}
              <div className="flex-1">
                <p className="font-bold text-lg mb-2">
                  Score: {score}/3 correct {!hasWrongSelections ? "✓" : "(with incorrect selections)"}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  {score === 3 && !hasWrongSelections
                    ? "Perfect! You've identified all the AI tells in this image."
                    : "The three main issues are: Distorted Hands, Inconsistent Lighting, and Unnatural Symmetry."
                  }
                </p>
                <p className="text-xs text-muted-foreground">
                  <strong>Pro tip:</strong> Always zoom in on hands, check lighting direction across the whole image, 
                  and look for perfect symmetry that seems too good to be true.
                </p>
              </div>
            </div>
          </Card>
        )}

        <div className="flex gap-4">
          {!showResult ? (
            <Button
              onClick={handleCheck}
              disabled={selectedIssues.length !== 3}
              className="neon-border"
            >
              Check Answer
            </Button>
          ) : score === 3 && !hasWrongSelections ? (
            <Button
              onClick={onComplete}
              className="neon-border-magenta bg-secondary/20 hover:bg-secondary/30"
            >
              Continue to Next Stage
            </Button>
          ) : (
            <Button
              onClick={() => {
                setShowResult(false);
                setSelectedIssues([]);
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

export default Stage3;
