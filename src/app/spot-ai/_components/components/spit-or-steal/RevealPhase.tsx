import { useState } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { Room, ContentPair } from "./types";

interface RevealPhaseProps {
  room: Room;
  content: ContentPair | null;
  isPlayer1: boolean;
}

const RevealPhase = ({ room, content, isPlayer1 }: RevealPhaseProps) => {
  const [localConfirmed, setLocalConfirmed] = useState(false);
  
  const myIsCorrect = isPlayer1 ? room.round_data?.p1_is_correct : room.round_data?.p2_is_correct;
  const myAnswer = isPlayer1 ? room.round_data?.p1_answer : room.round_data?.p2_answer;
  const myReadyKey = isPlayer1 ? 'p1_ready' : 'p2_ready';
  const hasConfirmed = localConfirmed || room.round_data?.[myReadyKey];

  const handleContinue = async () => {
    // Mark this player as ready
    const updatedRoundData = {
      ...room.round_data,
      [myReadyKey]: true
    };

    const otherReadyKey = isPlayer1 ? 'p2_ready' : 'p1_ready';
    const otherPlayerReady = room.round_data?.[otherReadyKey];

    const updateData: any = {
      round_data: updatedRoundData
    };

    // If both players are ready, move to prediction phase
    if (otherPlayerReady) {
      updateData.game_state = `round_${room.current_round}_prediction`;
      // Reset ready flags
      updateData.round_data.p1_ready = false;
      updateData.round_data.p2_ready = false;
    }

    const { error } = await supabase
      .from('rooms')
      .update(updateData)
      .eq('id', room.id);

    if (error) {
      console.error('Error continuing:', error);
      alert(`Failed to continue: ${error.message}`);
    } else {
      setLocalConfirmed(true);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <Card className="playful-card">
        <CardHeader>
          <CardTitle className="text-3xl gradient-text text-center">
            Your Result
          </CardTitle>
          <CardDescription className="text-center text-lg">
            See how you did (your opponent can't see this yet)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Your Answer */}
          <div className="bg-muted p-6 rounded-lg">
            <h3 className="font-semibold mb-2">You answered:</h3>
            <p className="text-2xl font-bold">
              {myAnswer === 'ai' ? '🤖 AI-Generated' : '👤 Human-Generated'}
            </p>
          </div>

          {/* Result */}
          <div className={`p-8 rounded-lg text-center ${myIsCorrect ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
            {myIsCorrect ? (
              <>
                <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-green-500">CORRECT!</h2>
                <p className="text-lg mt-2">You identified it correctly!</p>
              </>
            ) : (
              <>
                <XCircle className="w-20 h-20 text-red-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-red-500">INCORRECT</h2>
                <p className="text-lg mt-2">That wasn't the right answer</p>
              </>
            )}
          </div>

          {/* Correct Answer */}
          <div className="bg-primary/10 p-6 rounded-lg">
            <h3 className="font-semibold mb-2">Correct Answer:</h3>
            <p className="text-xl font-bold">
              {content?.correct_answer === 'ai' ? '🤖 AI-Generated' : '👤 Human-Generated'}
            </p>
          </div>

          {!hasConfirmed ? (
            <Button onClick={handleContinue} size="lg" className="w-full">
              Continue to Prediction Phase
            </Button>
          ) : (
            <div className="text-center p-6 bg-primary/10 rounded-lg">
              <p className="text-lg font-semibold">✓ Ready!</p>
              <p className="text-muted-foreground mt-2">
                Waiting for opponent to continue...
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="text-center text-sm text-muted-foreground">
        Round {room.current_round} of 5
      </div>
    </div>
  );
};

export default RevealPhase;
