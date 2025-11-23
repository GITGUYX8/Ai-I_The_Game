import { useState } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { CheckCircle2, XCircle, Trophy } from "lucide-react";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { Room } from "./types";

interface ScorePhaseProps {
  room: Room;
  isPlayer1: boolean;
}

const ScorePhase = ({ room, isPlayer1 }: ScorePhaseProps) => {
  const [localConfirmed, setLocalConfirmed] = useState(false);
  
  const myIsCorrect = isPlayer1 ? room.round_data?.p1_is_correct : room.round_data?.p2_is_correct;
  const opponentIsCorrect = isPlayer1 ? room.round_data?.p2_is_correct : room.round_data?.p1_is_correct;
  const myReadyKey = isPlayer1 ? 'p1_ready' : 'p2_ready';
  const hasConfirmed = localConfirmed || room.round_data?.[myReadyKey];

  // Calculate points earned this round
  const calculatePoints = () => {
    if (myIsCorrect && opponentIsCorrect) {
      return 1; // Both correct: +1 each
    } else if (myIsCorrect && !opponentIsCorrect) {
      return 2; // Only I'm correct: +2
    } else {
      return 0; // I'm wrong: 0 points
    }
  };

  const pointsEarned = calculatePoints();

  const handleNextRound = async () => {
    // Mark this player as ready
    const updatedRoundData = {
      ...room.round_data,
      [myReadyKey]: true
    };

    const otherReadyKey = isPlayer1 ? 'p2_ready' : 'p1_ready';
    const otherPlayerReady = room.round_data?.[otherReadyKey];

    // Only proceed if both players are ready
    if (!otherPlayerReady) {
      // Just mark as ready and wait
      const { error } = await supabase
        .from('rooms')
        .update({
          round_data: updatedRoundData
        })
        .eq('id', room.id);

      if (error) {
        console.error('Error marking ready:', error);
        alert(`Failed to continue: ${error.message}`);
      } else {
        setLocalConfirmed(true);
      }
      return;
    }

    // Both players ready - calculate scores and move on
    const newScore = (isPlayer1 ? room.player_1_score : room.player_2_score) + pointsEarned;
    const opponentPoints = opponentIsCorrect && myIsCorrect ? 1 : (opponentIsCorrect ? 2 : 0);
    const newOpponentScore = (isPlayer1 ? room.player_2_score : room.player_1_score) + opponentPoints;

    if (room.current_round >= 5) {
      // Game over
      const { error } = await supabase
        .from('rooms')
        .update({
          game_state: 'game_over',
          player_1_score: isPlayer1 ? newScore : newOpponentScore,
          player_2_score: isPlayer1 ? newOpponentScore : newScore
        })
        .eq('id', room.id);

      if (error) {
        console.error('Error ending game:', error);
        alert(`Failed to end game: ${error.message}`);
      }
    } else {
      // Determine content type based on round number
      // Round 1-2: Images
      // Round 3-4: Videos  
      // Round 5: Text
      const nextRound = room.current_round + 1;
      let contentType: 'image' | 'video' | 'text';
      
      if (nextRound <= 2) {
        contentType = 'image';
      } else if (nextRound <= 4) {
        contentType = 'video';
      } else {
        contentType = 'text';
      }

      console.log(`Fetching ${contentType} content for round ${nextRound}`);

      // Get list of already used content IDs to avoid duplicates
      const usedContentIds = room.round_data?.used_content_ids || [];
      if (room.round_data?.content_id) {
        usedContentIds.push(room.round_data.content_id);
      }

      console.log('Used content IDs:', usedContentIds);

      // Fetch all content of this type
      const { data: allContent, error: contentError } = await supabase
        .from('content_pairs')
        .select('*')
        .eq('round_type', contentType);

      if (contentError || !allContent || allContent.length === 0) {
        console.error('Error fetching content:', contentError);
        alert(`Failed to load next content: ${contentError?.message || 'No content available'}`);
        return;
      }

      // Filter out already-used content
      const availableContent = allContent.filter(c => !usedContentIds.includes(c.id));
      
      console.log('Available content:', availableContent.length, 'out of', allContent.length);

      // If all content has been used, reset and use all again
      const content = availableContent.length > 0 
        ? availableContent[Math.floor(Math.random() * availableContent.length)]
        : allContent[Math.floor(Math.random() * allContent.length)];

      console.log('Selected content ID:', content.id, 'for round', nextRound);

      // Update used content IDs list
      const newUsedContentIds = availableContent.length > 0 
        ? [...usedContentIds, content.id]
        : [content.id]; // Reset if we've used all content

      // Next round
      const { error } = await supabase
        .from('rooms')
        .update({
          current_round: room.current_round + 1,
          game_state: `round_${room.current_round + 1}_question`,
          player_1_score: isPlayer1 ? newScore : newOpponentScore,
          player_2_score: isPlayer1 ? newOpponentScore : newScore,
          round_data: { 
            content_id: content?.id, 
            p1_ready: false, 
            p2_ready: false,
            used_content_ids: newUsedContentIds
          }
        })
        .eq('id', room.id);

      if (error) {
        console.error('Error starting next round:', error);
        alert(`Failed to start next round: ${error.message}`);
      }
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <Card className="playful-card">
        <CardHeader>
          <CardTitle className="text-3xl gradient-text text-center">
            Round Results
          </CardTitle>
          <CardDescription className="text-center text-lg">
            See how both players performed
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Results Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Your Result */}
            <div className={`p-6 rounded-lg border-2 ${myIsCorrect ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'}`}>
              <h3 className="font-bold mb-3 text-center">YOU</h3>
              <div className="text-center">
                {myIsCorrect ? (
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-2" />
                ) : (
                  <XCircle className="w-16 h-16 text-red-500 mx-auto mb-2" />
                )}
                <p className="text-xl font-bold">{myIsCorrect ? 'CORRECT' : 'WRONG'}</p>
              </div>
            </div>

            {/* Opponent Result */}
            <div className={`p-6 rounded-lg border-2 ${opponentIsCorrect ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'}`}>
              <h3 className="font-bold mb-3 text-center">OPPONENT</h3>
              <div className="text-center">
                {opponentIsCorrect ? (
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-2" />
                ) : (
                  <XCircle className="w-16 h-16 text-red-500 mx-auto mb-2" />
                )}
                <p className="text-xl font-bold">{opponentIsCorrect ? 'CORRECT' : 'WRONG'}</p>
              </div>
            </div>
          </div>

          {/* Points Earned */}
          <div className={`p-8 rounded-lg text-center ${pointsEarned > 0 ? 'bg-gradient-to-br from-primary/20 to-secondary/20' : 'bg-muted'}`}>
            <Trophy className="w-16 h-16 mx-auto mb-4 text-primary" />
            <h2 className="text-3xl font-bold mb-2">
              {pointsEarned > 0 ? `+${pointsEarned} Points!` : 'No Points'}
            </h2>
            <p className="text-muted-foreground">
              {myIsCorrect && opponentIsCorrect && "Both correct - you each get 1 point"}
              {myIsCorrect && !opponentIsCorrect && "Only you were correct - you get 2 points!"}
              {!myIsCorrect && opponentIsCorrect && "Only opponent was correct - they get 2 points"}
              {!myIsCorrect && !opponentIsCorrect && "Both wrong - no points awarded"}
            </p>
          </div>

          {/* Current Scores */}
          <div className="bg-muted p-6 rounded-lg">
            <h3 className="font-bold text-center mb-4">Current Scores</h3>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-sm text-muted-foreground mb-1">You</p>
                <p className="text-3xl font-bold text-primary">
                  {(isPlayer1 ? room.player_1_score : room.player_2_score) + pointsEarned}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Opponent</p>
                <p className="text-3xl font-bold text-secondary">
                  {(isPlayer1 ? room.player_2_score : room.player_1_score) + (opponentIsCorrect && myIsCorrect ? 1 : (opponentIsCorrect ? 2 : 0))}
                </p>
              </div>
            </div>
          </div>

          {!hasConfirmed ? (
            <Button onClick={handleNextRound} size="lg" className="w-full">
              {room.current_round >= 5 ? 'See Final Results' : 'Next Round'}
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

export default ScorePhase;
