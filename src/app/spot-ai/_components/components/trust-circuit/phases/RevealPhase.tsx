import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { Button } from "@spot-ai/components/ui/button";
import { Textarea } from "@spot-ai/components/ui/textarea";
import { Check, X } from "lucide-react";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { Room, ContentPair } from "../types";

interface RevealPhaseProps {
  room: Room;
  content: ContentPair | null;
  myRole: 'human_thinker' | 'ai_bot' | null;
  opponentRole: 'human_thinker' | 'ai_bot' | null;
  isPlayer1: boolean;
}

const RevealPhase = ({ room, content, myRole, opponentRole, isPlayer1 }: RevealPhaseProps) => {
  const [reasoning, setReasoning] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const myChoice = isPlayer1 ? room.round_data.p1_choice : room.round_data.p2_choice;
  const opponentChoice = isPlayer1 ? room.round_data.p2_choice : room.round_data.p1_choice;
  const hasReason = isPlayer1 ? room.round_data.p1_reason : room.round_data.p2_reason;

  if (!content || !myChoice || !opponentChoice) return null;

  const myCorrect = (myRole === 'human_thinker' && myChoice === content.human_content) ||
                    (myRole === 'ai_bot' && myChoice === content.ai_content);
  const opponentCorrect = (opponentRole === 'human_thinker' && opponentChoice === content.human_content) ||
                          (opponentRole === 'ai_bot' && opponentChoice === content.ai_content);

  const submitReasoning = async () => {
    if (!reasoning.trim() || submitting) return;
    setSubmitting(true);

    const updateKey = isPlayer1 ? 'p1_reason' : 'p2_reason';
    const newRoundData = { ...room.round_data, [updateKey]: reasoning.trim() };

    console.log('Submitting reasoning:', reasoning.trim(), 'for', updateKey);

    const { error } = await supabase
      .from('rooms')
      .update({ round_data: newRoundData })
      .eq('id', room.id);

    if (error) {
      console.error('Error submitting reasoning:', error);
      setSubmitting(false);
      return;
    }

    // Check if both submitted reasoning
    if ((isPlayer1 && newRoundData.p2_reason) || (!isPlayer1 && newRoundData.p1_reason)) {
      console.log('Both players submitted reasoning, moving to rate phase');
      const { error: stateError } = await supabase
        .from('rooms')
        .update({ game_state: `round_${room.current_round}_rate` })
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
          <CardTitle className="text-3xl gradient-text">Choices Revealed!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">
                  {myRole === 'human_thinker' ? '🧠 You (Human)' : '🤖 You (AI Bot)'}
                </span>
                {myCorrect ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <X className="w-5 h-5 text-red-500" />
                )}
              </div>
              <div className="text-sm">
                Chose: <strong>Option {myChoice.toUpperCase()}</strong>
              </div>
              <div className="text-sm">
                {myCorrect ? '✅ Correct!' : '❌ Incorrect'}
              </div>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">
                  {opponentRole === 'human_thinker' ? '🧠 Opponent (Human)' : '🤖 Opponent (AI Bot)'}
                </span>
                {opponentCorrect ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <X className="w-5 h-5 text-red-500" />
                )}
              </div>
              <div className="text-sm">
                Chose: <strong>Option {opponentChoice.toUpperCase()}</strong>
              </div>
              <div className="text-sm">
                {opponentCorrect ? '✅ Correct!' : '❌ Incorrect'}
              </div>
            </div>
          </div>

          <div className="p-4 bg-primary/10 rounded-lg">
            <div className="text-sm font-semibold mb-2">Correct Answer:</div>
            <div className="text-sm">
              Human content: <strong>Option {content.human_content.toUpperCase()}</strong>
            </div>
            <div className="text-sm">
              AI content: <strong>Option {content.ai_content.toUpperCase()}</strong>
            </div>
          </div>
        </CardContent>
      </Card>

      {hasReason ? (
        <Card className="playful-card">
          <CardContent className="pt-6 text-center">
            <div className="text-2xl mb-2">✅</div>
            <h3 className="text-xl font-semibold mb-2">Reasoning Submitted</h3>
            <p className="text-muted-foreground">Waiting for your opponent...</p>
          </CardContent>
        </Card>
      ) : (
        <Card className="playful-card">
          <CardHeader>
            <CardTitle>Explain Your Reasoning</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={reasoning}
              onChange={(e) => setReasoning(e.target.value)}
              placeholder={
                myRole === 'human_thinker'
                  ? "Why did you think this was the human content? Be intuitive and natural..."
                  : "Why did you think this was the AI content? Be logical and analytical..."
              }
              rows={4}
            />
            <Button
              onClick={submitReasoning}
              disabled={!reasoning.trim() || submitting}
              className="w-full"
              size="lg"
            >
              Submit Reasoning
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default RevealPhase;
