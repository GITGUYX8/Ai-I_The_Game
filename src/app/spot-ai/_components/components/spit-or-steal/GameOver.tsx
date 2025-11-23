import { Button } from "@spot-ai/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { Trophy, Medal } from "lucide-react";
import type { Room } from "./types";

interface GameOverProps {
  room: Room;
  isPlayer1: boolean;
  onBack: () => void;
}

const GameOver = ({ room, isPlayer1, onBack }: GameOverProps) => {
  const myScore = isPlayer1 ? room.player_1_score : room.player_2_score;
  const opponentScore = isPlayer1 ? room.player_2_score : room.player_1_score;
  const myUsername = isPlayer1 ? room.player_1_username : room.player_2_username;
  const opponentUsername = isPlayer1 ? room.player_2_username : room.player_1_username;
  const won = myScore > opponentScore;
  const tied = myScore === opponentScore;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <Card className="playful-card">
        <CardHeader>
          <CardTitle className="text-4xl gradient-text text-center">
            Game Over!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Winner Announcement */}
          <div className={`p-12 rounded-lg text-center ${
            won ? 'bg-gradient-to-br from-primary/30 to-secondary/30' : 
            tied ? 'bg-gradient-to-br from-accent/30 to-primary/30' : 
            'bg-muted'
          }`}>
            {won ? (
              <>
                <Trophy className="w-24 h-24 mx-auto mb-4 text-primary animate-bounce" />
                <h2 className="text-5xl font-bold mb-2">YOU WIN! 🎉</h2>
                <p className="text-xl">Congratulations on spotting the truth!</p>
              </>
            ) : tied ? (
              <>
                <Medal className="w-24 h-24 mx-auto mb-4 text-accent" />
                <h2 className="text-5xl font-bold mb-2">IT'S A TIE! 🤝</h2>
                <p className="text-xl">You both mastered deception equally!</p>
              </>
            ) : (
              <>
                <Medal className="w-24 h-24 mx-auto mb-4 text-muted-foreground" />
                <h2 className="text-5xl font-bold mb-2">YOU LOST 😔</h2>
                <p className="text-xl">Better luck next time!</p>
              </>
            )}
          </div>

          {/* Final Scores */}
          <div className="bg-muted p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-center mb-6">Final Scores</h3>
            <div className="grid grid-cols-2 gap-6 text-center">
              <div className={`p-6 rounded-lg ${won ? 'bg-primary/20 border-2 border-primary' : 'bg-background'}`}>
                <p className="text-sm text-muted-foreground mb-2">{myUsername || 'YOU'}</p>
                <p className="text-6xl font-bold text-primary">{myScore}</p>
                <p className="text-xs text-muted-foreground mt-2">points</p>
              </div>
              <div className={`p-6 rounded-lg ${!won && !tied ? 'bg-secondary/20 border-2 border-secondary' : 'bg-background'}`}>
                <p className="text-sm text-muted-foreground mb-2">{opponentUsername || 'OPPONENT'}</p>
                <p className="text-6xl font-bold text-secondary">{opponentScore}</p>
                <p className="text-xs text-muted-foreground mt-2">points</p>
              </div>
            </div>
          </div>

          {/* Game Stats */}
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-background rounded-lg">
              <p className="text-2xl font-bold">{room.current_round}</p>
              <p className="text-sm text-muted-foreground">Rounds Played</p>
            </div>
            <div className="p-4 bg-background rounded-lg">
              <p className="text-2xl font-bold">{Math.round((myScore / (room.current_round * 2)) * 100)}%</p>
              <p className="text-sm text-muted-foreground">Your Accuracy</p>
            </div>
            <div className="p-4 bg-background rounded-lg">
              <p className="text-2xl font-bold">{myScore + opponentScore}</p>
              <p className="text-sm text-muted-foreground">Total Points</p>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button onClick={onBack} size="lg" className="w-full">
              Back to Menu
            </Button>
          </div>

          <div className="text-center text-sm text-muted-foreground italic">
            "In a world of deception, truth is the ultimate weapon"
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GameOver;
