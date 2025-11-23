import { useState } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { Room } from "./types";

interface PredictionPhaseProps {
  room: Room;
  isPlayer1: boolean;
}

const PredictionPhase = ({ room, isPlayer1 }: PredictionPhaseProps) => {
  const [prediction, setPrediction] = useState<'correct' | 'incorrect' | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [localPredicted, setLocalPredicted] = useState(false);

  const myPredictionKey = isPlayer1 ? 'p1_prediction' : 'p2_prediction';
  const hasPredicted = localPredicted || room.round_data?.[myPredictionKey];

  const handleSubmit = async () => {
    if (!prediction || submitting) return;

    setSubmitting(true);

    // Build updated round_data with the new prediction
    const updatedRoundData = {
      ...room.round_data,
      [myPredictionKey]: prediction
    };

    const updateData: any = {
      round_data: updatedRoundData
    };

    // Check if both players have predicted
    const otherPredictionKey = isPlayer1 ? 'p2_prediction' : 'p1_prediction';
    const otherPlayerPredicted = room.round_data?.[otherPredictionKey];

    if (otherPlayerPredicted) {
      // Both predicted, move to score phase
      updateData.game_state = `round_${room.current_round}_score`;
    }

    const { error } = await supabase
      .from('rooms')
      .update(updateData)
      .eq('id', room.id);

    if (error) {
      console.error('Error submitting prediction:', error);
      alert(`Failed to submit prediction: ${error.message}`);
    } else {
      setLocalPredicted(true);
    }

    setSubmitting(false);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <Card className="playful-card">
        <CardHeader>
          <CardTitle className="text-3xl gradient-text text-center">
            Prediction Phase
          </CardTitle>
          <CardDescription className="text-center text-lg">
            Did your opponent answer correctly?
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-accent/10 p-6 rounded-lg text-center">
            <h3 className="text-xl font-bold mb-2">🎭 The Mind Game Begins</h3>
            <p className="text-muted-foreground">
              Use the chat to bluff, bargain, and mislead!
              Your prediction will affect your score.
            </p>
          </div>

          {/* Prediction Options */}
          {!hasPredicted ? (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-center mb-4">
                What do you think?
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant={prediction === 'correct' ? 'default' : 'outline'}
                  size="lg"
                  onClick={() => setPrediction('correct')}
                  className="h-32 text-lg flex-col"
                >
                  <CheckCircle2 className="w-12 h-12 mb-2" />
                  They Got It Right
                </Button>
                <Button
                  variant={prediction === 'incorrect' ? 'default' : 'outline'}
                  size="lg"
                  onClick={() => setPrediction('incorrect')}
                  className="h-32 text-lg flex-col"
                >
                  <XCircle className="w-12 h-12 mb-2" />
                  They Got It Wrong
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center p-6 bg-primary/10 rounded-lg">
              <p className="text-lg font-semibold">✓ Prediction submitted!</p>
              <p className="text-muted-foreground mt-2">
                Waiting for opponent's prediction...
              </p>
            </div>
          )}

          {/* Submit Button */}
          {!hasPredicted && (
            <Button
              onClick={handleSubmit}
              disabled={!prediction || submitting}
              size="lg"
              className="w-full"
            >
              {submitting ? 'Submitting...' : 'Lock In Prediction'}
            </Button>
          )}

          <div className="bg-muted p-4 rounded-lg text-sm">
            <h4 className="font-semibold mb-2">💡 Scoring Reminder:</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Both correct answers: +1 point each</li>
              <li>• One correct, one wrong: Correct player gets +2 points</li>
              <li>• Both wrong: 0 points each</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="text-center text-sm text-muted-foreground">
        Round {room.current_round} of 5
      </div>
    </div>
  );
};

export default PredictionPhase;
