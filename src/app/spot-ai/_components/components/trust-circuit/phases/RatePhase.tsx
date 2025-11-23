import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { Button } from "@spot-ai/components/ui/button";
import { Check, X } from "lucide-react";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { Room, ContentPair } from "../types";

interface RatePhaseProps {
  room: Room;
  content: ContentPair | null;
  myRole: 'human_thinker' | 'ai_bot' | null;
  opponentRole: 'human_thinker' | 'ai_bot' | null;
  isPlayer1: boolean;
}

const RatePhase = ({ room, content, myRole, opponentRole, isPlayer1 }: RatePhaseProps) => {
  const [submitting, setSubmitting] = useState(false);

  const myChoice = isPlayer1 ? room.round_data.p1_choice : room.round_data.p2_choice;
  const opponentChoice = isPlayer1 ? room.round_data.p2_choice : room.round_data.p1_choice;
  const myReason = isPlayer1 ? room.round_data.p1_reason : room.round_data.p2_reason;
  const opponentReason = isPlayer1 ? room.round_data.p2_reason : room.round_data.p1_reason;
  const hasRated = isPlayer1 ? room.round_data.p1_rating_of_p2 : room.round_data.p2_rating_of_p1;

  if (!content) return null;

  const myCorrect = (myRole === 'human_thinker' && myChoice === content.human_content) ||
                    (myRole === 'ai_bot' && myChoice === content.ai_content);
  const opponentCorrect = (opponentRole === 'human_thinker' && opponentChoice === content.human_content) ||
                          (opponentRole === 'ai_bot' && opponentChoice === content.ai_content);

  const submitRating = async (rating: 'correct' | 'incorrect') => {
    if (submitting) return;
    setSubmitting(true);

    const updateKey = isPlayer1 ? 'p1_rating_of_p2' : 'p2_rating_of_p1';
    const newRoundData = { ...room.round_data, [updateKey]: rating };

    console.log('Submitting rating:', rating, 'for', updateKey);

    const { error } = await supabase
      .from('rooms')
      .update({ round_data: newRoundData })
      .eq('id', room.id);

    if (error) {
      console.error('Error submitting rating:', error);
      setSubmitting(false);
      return;
    }

    // Check if both rated
    if ((isPlayer1 && newRoundData.p2_rating_of_p1) || (!isPlayer1 && newRoundData.p1_rating_of_p2)) {
      console.log('Both players rated, moving to decision phase');
      const { error: stateError } = await supabase
        .from('rooms')
        .update({ game_state: `round_${room.current_round}_decision` })
        .eq('id', room.id);
      
      if (stateError) {
        console.error('Error updating game state:', stateError);
      }
    }

    setSubmitting(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <Card className="playful-card">
        <CardHeader>
          <CardTitle className="text-3xl gradient-text">Rate Your Opponent</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">
                {myRole === 'human_thinker' ? '🧠 Your Answer' : '🤖 Your Answer'}
              </h3>
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span>Choice: <strong>Option {myChoice?.toUpperCase()}</strong></span>
                  {myCorrect ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <X className="w-5 h-5 text-red-500" />
                  )}
                </div>
                <div className="text-sm text-muted-foreground italic mt-2">
                  &ldquo;{myReason}&rdquo;
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg">
                {opponentRole === 'human_thinker' ? '🧠 Opponent Answer' : '🤖 Opponent Answer'}
              </h3>
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span>Choice: <strong>Option {opponentChoice?.toUpperCase()}</strong></span>
                  {opponentCorrect ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <X className="w-5 h-5 text-red-500" />
                  )}
                </div>
                <div className="text-sm text-muted-foreground italic mt-2">
                  &ldquo;{opponentReason}&rdquo;
                </div>
              </div>
            </div>
          </div>

          {hasRated ? (
            <div className="text-center p-6 bg-primary/10 rounded-lg">
              <div className="text-2xl mb-2">✅</div>
              <h3 className="text-xl font-semibold mb-2">Rating Submitted</h3>
              <p className="text-muted-foreground">Waiting for your opponent...</p>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-center text-muted-foreground">
                Based on their reasoning, was your opponent&apos;s answer actually correct?
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <Button
                  onClick={() => submitRating('correct')}
                  size="lg"
                  className="h-auto py-6 bg-green-500 hover:bg-green-600"
                  disabled={submitting}
                >
                  <Check className="w-6 h-6 mr-2" />
                  Rated: Correct
                </Button>
                <Button
                  onClick={() => submitRating('incorrect')}
                  size="lg"
                  className="h-auto py-6 bg-red-500 hover:bg-red-600"
                  disabled={submitting}
                >
                  <X className="w-6 h-6 mr-2" />
                  Rated: Incorrect
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default RatePhase;
