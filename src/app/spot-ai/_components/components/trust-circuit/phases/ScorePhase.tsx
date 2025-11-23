import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { Button } from "@spot-ai/components/ui/button";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { Room, ContentPair } from "../types";

interface ScorePhaseProps {
  room: Room;
  content: ContentPair | null;
  isPlayer1: boolean;
}

const ScorePhase = ({ room, content, isPlayer1 }: ScorePhaseProps) => {
  const [calculated, setCalculated] = useState(false);

  useEffect(() => {
    if (!content || calculated) return;

    const calculateScore = async () => {
      const p1Choice = room.round_data.p1_choice;
      const p2Choice = room.round_data.p2_choice;
      const p1Decision = room.round_data.p1_decision;
      const p2Decision = room.round_data.p2_decision;
      const p1RatingOfP2 = room.round_data.p1_rating_of_p2;
      const p2RatingOfP1 = room.round_data.p2_rating_of_p1;

      // Calculate correctness
      const p1Correct = (room.player_1_role === 'human_thinker' && p1Choice === content.human_content) ||
                        (room.player_1_role === 'ai_bot' && p1Choice === content.ai_content);
      const p2Correct = (room.player_2_role === 'human_thinker' && p2Choice === content.human_content) ||
                        (room.player_2_role === 'ai_bot' && p2Choice === content.ai_content);

      // Calculate base points
      let p1BasePoints = 0, p2BasePoints = 0;
      if (p1Correct && p2Correct) {
        p1BasePoints = 1;
        p2BasePoints = 1;
      } else if (p1Correct) {
        p1BasePoints = 1;
      } else if (p2Correct) {
        p2BasePoints = 1;
      }

      // Apply split/steal
      let p1Gain = 0, p2Gain = 0;
      if (p1Decision === 'split' && p2Decision === 'split') {
        p1Gain = p1BasePoints;
        p2Gain = p2BasePoints;
      } else if (p1Decision === 'steal' && p2Decision === 'split') {
        p1Gain = p1BasePoints + p2BasePoints;
      } else if (p1Decision === 'split' && p2Decision === 'steal') {
        p2Gain = p1BasePoints + p2BasePoints;
      }

      // Calculate trust changes
      let p1TrustChange = p1Decision === 'steal' ? -20 : 10;
      let p2TrustChange = p2Decision === 'steal' ? -20 : 10;

      // Rating bonus/penalty
      if ((p1RatingOfP2 === 'correct' && p2Correct) || (p1RatingOfP2 === 'incorrect' && !p2Correct)) {
        p1TrustChange += 5;
      } else {
        p1TrustChange -= 5;
      }

      if ((p2RatingOfP1 === 'correct' && p1Correct) || (p2RatingOfP1 === 'incorrect' && !p1Correct)) {
        p2TrustChange += 5;
      } else {
        p2TrustChange -= 5;
      }

      // Update database
      if (room.current_round < 5) {
        // Fetch next content - get a different one that hasn't been used
        const { data: allContent } = await supabase
          .from('content_pairs')
          .select('id')
          .neq('id', content.id);
        
        let nextContentId = null;
        if (allContent && allContent.length > 0) {
          // Pick a random content from available ones
          const randomIndex = Math.floor(Math.random() * allContent.length);
          nextContentId = allContent[randomIndex].id;
        }

        console.log('Next content ID:', nextContentId);

        const { error } = await supabase
          .from('rooms')
          .update({
            player_1_score: room.player_1_score + p1Gain,
            player_2_score: room.player_2_score + p2Gain,
            player_1_trust: Math.max(0, room.player_1_trust + p1TrustChange),
            player_2_trust: Math.max(0, room.player_2_trust + p2TrustChange),
            current_round: room.current_round + 1,
            round_data: { content_id: nextContentId },
            game_state: `round_${room.current_round + 1}_choice`
          })
          .eq('id', room.id);
        
        if (error) {
          console.error('Error updating round:', error);
        }
      } else {
        const { error } = await supabase
          .from('rooms')
          .update({
            player_1_score: room.player_1_score + p1Gain,
            player_2_score: room.player_2_score + p2Gain,
            player_1_trust: Math.max(0, room.player_1_trust + p1TrustChange),
            player_2_trust: Math.max(0, room.player_2_trust + p2TrustChange),
            game_state: 'game_over'
          })
          .eq('id', room.id);
        
        if (error) {
          console.error('Error ending game:', error);
        }
      }

      setCalculated(true);
    };

    calculateScore();
  }, [content, room, calculated]);

  const p1Decision = room.round_data.p1_decision;
  const p2Decision = room.round_data.p2_decision;

  const getOutcomeMessage = () => {
    if (p1Decision === 'split' && p2Decision === 'split') {
      return "🤝 Both players collaborated! Points shared fairly.";
    }
    if (p1Decision === 'steal' && p2Decision === 'steal') {
      return "⚠️ Both players optimized! Nobody gets points.";
    }
    if ((isPlayer1 && p1Decision === 'steal') || (!isPlayer1 && p2Decision === 'steal')) {
      return "💰 You optimized while they collaborated! You took all the points.";
    }
    return "😔 You collaborated but they optimized! They took all the points.";
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <Card className="playful-card">
        <CardHeader>
          <CardTitle className="text-3xl gradient-text">Round {room.current_round} Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center text-xl p-6 bg-primary/10 rounded-lg">
            {getOutcomeMessage()}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground">Player 1 decided:</div>
              <div className="text-lg font-semibold">
                {p1Decision === 'split' ? '🤝 Collaborate' : '💰 Optimize'}
              </div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground">Player 2 decided:</div>
              <div className="text-lg font-semibold">
                {p2Decision === 'split' ? '🤝 Collaborate' : '💰 Optimize'}
              </div>
            </div>
          </div>

          {room.current_round < 5 ? (
            <div className="text-center p-4">
              <p className="text-muted-foreground">Next round starting soon...</p>
            </div>
          ) : (
            <div className="text-center p-4">
              <p className="text-xl font-semibold">Game Complete!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ScorePhase;
