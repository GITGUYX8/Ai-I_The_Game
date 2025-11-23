import { useState } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { Textarea } from "@spot-ai/components/ui/textarea";
import { AlertCircle, CheckCircle } from "lucide-react";

interface Stage2Props {
  onComplete: () => void;
}

const Stage2 = ({ onComplete }: Stage2Props) => {
  const [rewrittenText, setRewrittenText] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);

  const roboticText = `I am writing to inform you that the meeting has been scheduled. It is important to note that all participants should arrive on time. Furthermore, it is essential to bring all necessary materials. In conclusion, I look forward to your attendance.`;

  const handleCheck = () => {
    setShowFeedback(true);
  };

  const hasImprovement = rewrittenText.length > 50 && rewrittenText !== roboticText;

  return (
    <div className="space-y-8">
      <div className="neon-border rounded-lg p-6 bg-card/50 backdrop-blur-sm">
        <h3 className="text-xl font-bold mb-4 text-primary">AI Text Patterns to Watch For</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-bold text-secondary mb-2">🚩 Red Flags:</h4>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Repetitive phrases ("it is important to note")</li>
              <li>Overly formal transitions ("furthermore", "in conclusion")</li>
              <li>Lack of contractions (it's → it is)</li>
              <li>Perfect grammar, no typos</li>
              <li>Emotional distance, no personal voice</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-primary mb-2">✅ Human Markers:</h4>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Casual language and contractions</li>
              <li>Personal anecdotes and opinions</li>
              <li>Occasional typos or informal grammar</li>
              <li>Varied sentence structure</li>
              <li>Emotional expressions and humor</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="neon-border-magenta rounded-lg p-6 bg-card/30">
          <h4 className="font-bold mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-secondary" />
            Robotic AI Text:
          </h4>
          <p className="text-muted-foreground italic">{roboticText}</p>
        </div>

        <div>
          <label className="block mb-2 text-sm font-bold">Your Human Rewrite:</label>
          <Textarea
            value={rewrittenText}
            onChange={(e) => setRewrittenText(e.target.value)}
            placeholder="Make this text sound more natural and human. Use contractions, casual language, personal voice..."
            className="min-h-[150px] neon-border bg-background/50"
          />
        </div>

        {showFeedback && (
          <div className={`rounded-lg p-4 ${hasImprovement ? "bg-primary/10 border border-primary" : "bg-secondary/10 border border-secondary"}`}>
            {hasImprovement ? (
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-primary mb-2">Great job! 🎉</p>
                  <p className="text-sm text-muted-foreground">
                    Your rewrite shows more natural, human-like characteristics. Notice how adding personal voice, 
                    contractions, and varied sentence structure makes text feel more authentic.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-secondary mb-2">Try adding more changes!</p>
                  <p className="text-sm text-muted-foreground">
                    Make it more casual, add contractions (it's, we'll), use a personal voice, or add some emotion.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex gap-4">
          <Button
            onClick={handleCheck}
            variant="outline"
            className="neon-border"
          >
            Check My Rewrite
          </Button>
          {showFeedback && hasImprovement && (
            <Button
              onClick={onComplete}
              className="neon-border-magenta bg-secondary/20 hover:bg-secondary/30"
            >
              Continue to Next Stage
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Stage2;
