import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { Button } from "@spot-ai/components/ui/button";
import { Handshake, TrendingUp } from "lucide-react";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { Room } from "../types";

interface DecisionPhaseProps {
  room: Room;
  myRole: 'human_thinker' | 'ai_bot' | null;
  isPlayer1: boolean;
}

const DecisionPhase = ({ room, myRole, isPlayer1 }: DecisionPhaseProps) => {
  const [submitting, setSubmitting] = useState(false);

  const hasDecided = isPlayer1 ? room.round_data.p1_decision : room.round_data.p2_decision;
  const opponentRating = isPlayer1 ? room.round_data.p2_rating_of_p1 : room.round_data.p1_rating_of_p2;
  const myRating = isPlayer1 ? room.round_data.p1_rating_of_p2 : room.round_data.p2_rating_of_p1;

  const submitDecision = async (decision: 'split' | 'steal') => {
    if (submitting) return;
    setSubmitting(true);

    const updateKey = isPlayer1 ? 'p1_decision' : 'p2_decision';
    const newRoundData = { ...room.round_data, [updateKey]: decision };

    console.log('Submitting decision:', decision, 'for', updateKey);

    const { error } = await supabase
      .from('rooms')
      .update({ round_data: newRoundData })
      .eq('id', room.id);

    if (error) {
      console.error('Error submitting decision:', error);
      setSubmitting(false);
      return;
    }

    // Check if both decided
    if ((isPlayer1 && newRoundData.p2_decision) || (!isPlayer1 && newRoundData.p1_decision)) {
      console.log('Both players decided, moving to score phase');
      const { error: stateError } = await supabase
        .from('rooms')
        .update({ game_state: `round_${room.current_round}_score` })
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
          <CardTitle className="text-3xl gradient-text">The Trust Decision</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 bg-muted rounded-lg">
              <div className="font-semibold mb-2">Opponent rated your answer:</div>
              <div className="text-lg">
                {opponentRating === 'correct' ? '✅ Correct' : '❌ Incorrect'}
              </div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="font-semibold mb-2">You rated their answer:</div>
              <div className="text-lg">
                {myRating === 'correct' ? '✅ Correct' : '❌ Incorrect'}
              </div>
            </div>
          </div>

          <div className="p-6 bg-primary/10 rounded-lg space-y-2 text-sm">
            <h3 className="font-semibold text-base mb-3">How Scoring Works:</h3>
            <div className="space-y-1">
              <div>✅ <strong>Both Collaborate:</strong> Both get their earned points</div>
              <div>💰 <strong>One Optimizes, One Collaborates:</strong> Optimizer gets all points</div>
              <div>⚠️ <strong>Both Optimize:</strong> Nobody gets points</div>
            </div>
          </div>

          {hasDecided ? (
            <div className="text-center p-6 bg-primary/10 rounded-lg">
              <div className="text-2xl mb-2">✅</div>
              <h3 className="text-xl font-semibold mb-2">Decision Submitted</h3>
              <p className="text-muted-foreground">Waiting for your opponent...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              <Button
                onClick={() => submitDecision('split')}
                size="lg"
                className="h-auto py-8 flex-col gap-3 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                disabled={submitting}
              >
                <Handshake className="w-10 h-10" />
                <div className="space-y-1">
                  <div className="text-xl font-bold">🤝 Collaborate</div>
                  <div className="text-xs opacity-90">Share points fairly</div>
                </div>
              </Button>

              <Button
                onClick={() => submitDecision('steal')}
                size="lg"
                className="h-auto py-8 flex-col gap-3 bg-gradient-to-br from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                disabled={submitting}
              >
                <TrendingUp className="w-10 h-10" />
                <div className="space-y-1">
                  <div className="text-xl font-bold">💰 Optimize</div>
                  <div className="text-xs opacity-90">Take all points</div>
                </div>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DecisionPhase;
