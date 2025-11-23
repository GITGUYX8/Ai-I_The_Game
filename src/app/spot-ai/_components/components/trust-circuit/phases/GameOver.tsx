import { Card, CardContent, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { Trophy, Award } from "lucide-react";
import type { Room } from "../types";

interface GameOverProps {
  room: Room;
  isPlayer1: boolean;
}

const GameOver = ({ room, isPlayer1 }: GameOverProps) => {
  const myScore = isPlayer1 ? room.player_1_score : room.player_2_score;
  const opponentScore = isPlayer1 ? room.player_2_score : room.player_1_score;
  const myTrust = isPlayer1 ? room.player_1_trust : room.player_2_trust;
  const opponentTrust = isPlayer1 ? room.player_2_trust : room.player_1_trust;

  const iWon = myScore > opponentScore;
  const tie = myScore === opponentScore;

  return (
    <div className="space-y-6 animate-fade-in-up">
      <Card className="playful-card">
        <CardHeader>
          <CardTitle className="text-4xl gradient-text text-center">
            {iWon ? '🎉 Victory!' : tie ? '🤝 Draw!' : '😔 Defeat'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-lg text-center ${iWon ? 'bg-gradient-to-br from-green-500/20 to-green-600/20 border-2 border-green-500' : 'bg-muted'}`}>
              <div className="text-6xl mb-4">
                {iWon ? <Trophy className="w-16 h-16 mx-auto text-yellow-500" /> : '👤'}
              </div>
              <div className="text-2xl font-bold mb-2">You</div>
              <div className="text-4xl font-bold mb-2">{myScore}</div>
              <div className="text-sm text-muted-foreground">
                Trust Score: {myTrust}
              </div>
            </div>

            <div className={`p-6 rounded-lg text-center ${!iWon && !tie ? 'bg-gradient-to-br from-green-500/20 to-green-600/20 border-2 border-green-500' : 'bg-muted'}`}>
              <div className="text-6xl mb-4">
                {!iWon && !tie ? <Trophy className="w-16 h-16 mx-auto text-yellow-500" /> : '👤'}
              </div>
              <div className="text-2xl font-bold mb-2">Opponent</div>
              <div className="text-4xl font-bold mb-2">{opponentScore}</div>
              <div className="text-sm text-muted-foreground">
                Trust Score: {opponentTrust}
              </div>
            </div>
          </div>

          <div className="p-6 bg-primary/10 rounded-lg text-center space-y-2">
            <Award className="w-12 h-12 mx-auto text-primary mb-4" />
            <h3 className="text-xl font-semibold">Game Complete!</h3>
            <p className="text-sm text-muted-foreground">
              Thank you for playing TRUST CIRCUIT: Spot the Fake
            </p>
            <div className="text-xs text-muted-foreground mt-4">
              Final Trust Scores measure your collaboration and judgment accuracy
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GameOver;
