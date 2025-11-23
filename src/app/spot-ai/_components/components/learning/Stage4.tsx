import { useState } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { Card } from "@spot-ai/components/ui/card";
import { Video, CheckCircle, XCircle } from "lucide-react";

interface Stage4Props {
  onComplete: () => void;
}

const Stage4 = ({ onComplete }: Stage4Props) => {
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const videos = [
    {
      id: 1,
      title: "Interview Clip A",
      isReal: false,
      clues: "Lip movements don't match audio perfectly, unnatural blink rate (too regular), slight jaw movement issues"
    },
    {
      id: 2,
      title: "Interview Clip B",
      isReal: true,
      clues: "Natural micro-expressions, irregular blinking, authentic eye movement during speech"
    },
    {
      id: 3,
      title: "Interview Clip C",
      isReal: false,
      clues: "Lighting inconsistencies on face edges, hair moves unnaturally, skin texture too smooth"
    }
  ];

  const handleSelect = (id: number) => {
    setSelectedVideo(id);
    setShowResult(false);
  };

  const handleCheck = () => {
    setShowResult(true);
  };

  const selectedClip = videos.find(v => v.id === selectedVideo);
  const isCorrect = selectedClip?.isReal === true;

  return (
    <div className="space-y-8">
      <div className="neon-border rounded-lg p-6 bg-card/50 backdrop-blur-sm">
        <h3 className="text-xl font-bold mb-4 text-primary">AI Video & Deepfake Detection</h3>
        <div className="space-y-4 text-muted-foreground">
          <p>Deepfakes and AI-generated videos are becoming increasingly sophisticated. Watch for:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-bold text-secondary mb-2">🎭 Visual Tells:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Lip-sync mismatches with audio</li>
                <li>Unnatural or too-regular blink patterns</li>
                <li>Lighting inconsistencies on face</li>
                <li>Hair/edge artifacts around face</li>
                <li>Overly smooth or waxy skin texture</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-2">🔍 Behavioral Clues:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Missing micro-expressions</li>
                <li>Robotic head movements</li>
                <li>Inconsistent eye contact</li>
                <li>Unnatural jaw movements</li>
                <li>Facial asymmetries during speech</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <p className="text-center text-lg">
          <strong className="text-foreground">Task:</strong> Watch the three clips and select the <span className="text-primary neon-text">genuine human video</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((video) => (
            <Card
              key={video.id}
              className={`p-4 cursor-pointer transition-all hover:scale-105 ${
                selectedVideo === video.id
                  ? "neon-border-magenta bg-secondary/10"
                  : "border-muted hover:border-primary"
              }`}
              onClick={() => handleSelect(video.id)}
            >
              <div className="aspect-video rounded-lg bg-gradient-to-br from-muted to-background border border-primary/20 flex items-center justify-center mb-4">
                <Video className="w-12 h-12 text-muted-foreground" />
              </div>
              <h4 className="font-bold text-center mb-2">{video.title}</h4>
              <p className="text-xs text-center text-muted-foreground">
                Click to select
              </p>
            </Card>
          ))}
        </div>

        {showResult && selectedClip && (
          <Card className={`p-6 ${isCorrect ? "neon-border bg-primary/10" : "border-secondary bg-secondary/10"}`}>
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle className="w-8 h-8 text-primary flex-shrink-0" />
              ) : (
                <XCircle className="w-8 h-8 text-secondary flex-shrink-0" />
              )}
              <div className="flex-1">
                <p className="font-bold text-lg mb-2">
                  {isCorrect ? "Correct! 🎉" : "Not quite..."}
                </p>
                <p className="text-sm text-muted-foreground mb-3">
                  {isCorrect 
                    ? "Clip B is the genuine human video. Great eye for detail!"
                    : `This clip ${selectedClip.isReal ? "is" : "isn't"} genuine.`
                  }
                </p>
                <p className="text-xs text-muted-foreground">
                  <strong>Clues:</strong> {selectedClip.clues}
                </p>
              </div>
            </div>
          </Card>
        )}

        <div className="flex gap-4">
          {!showResult ? (
            <Button
              onClick={handleCheck}
              disabled={selectedVideo === null}
              className="neon-border"
            >
              Check Answer
            </Button>
          ) : isCorrect ? (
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
                setSelectedVideo(null);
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

export default Stage4;
