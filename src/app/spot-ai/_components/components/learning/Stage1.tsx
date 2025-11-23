import { useState } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { Card } from "@spot-ai/components/ui/card";
import { Sparkles, User } from "lucide-react";

interface Stage1Props {
  onComplete: () => void;
}

const Stage1 = ({ onComplete }: Stage1Props) => {
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  const cards = [
    {
      text: "I'd be happy to assist you with that. Let me provide a comprehensive overview of the topic.",
      isAI: true,
      explanation: "AI often uses formal, structured language with phrases like 'happy to assist' and 'comprehensive overview'"
    },
    {
      text: "honestly idk but like... maybe try turning it off and on again? worked for me lol",
      isAI: false,
      explanation: "Human text shows casual tone, uncertainties, and personal experience with informal language"
    },
    {
      text: "The implementation requires careful consideration of multiple factors, including but not limited to...",
      isAI: true,
      explanation: "AI tends to use verbose, formal structures and hedging language like 'careful consideration'"
    },
    {
      text: "Ugh this is so frustrating!! Why does everything have to be so complicated?? 😤",
      isAI: false,
      explanation: "Strong emotions, multiple punctuation marks, and emojis are typically human characteristics"
    }
  ];

  const handleCardClick = (index: number, isAI: boolean) => {
    if (!flippedCards.includes(index)) {
      setFlippedCards([...flippedCards, index]);
      if (isAI) {
        setCorrectAnswers(correctAnswers + 1);
      }
    }
  };

  const allCardsFlipped = flippedCards.length === cards.length;

  return (
    <div className="space-y-8">
      <div className="neon-border rounded-lg p-6 bg-card/50 backdrop-blur-sm">
        <h3 className="text-xl font-bold mb-4 text-primary">Understanding AI Generation</h3>
        <p className="text-muted-foreground mb-4">
          AI models like GPT create text by predicting the next word based on patterns learned from massive datasets. 
          Image and video models work similarly, generating pixels based on learned patterns.
        </p>
        <p className="text-muted-foreground">
          <strong className="text-foreground">Your Task:</strong> Click on the cards below and identify which texts were written by AI. 
          AI text often has formal tone, consistent structure, and lacks personal quirks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card, index) => (
          <Card
            key={index}
            className={`p-6 cursor-pointer transition-all hover:scale-105 ${
              flippedCards.includes(index)
                ? card.isAI
                  ? "neon-border-magenta bg-secondary/10"
                  : "neon-border bg-primary/10"
                : "border-muted bg-card/30"
            }`}
            onClick={() => handleCardClick(index, card.isAI)}
          >
            <div className="flex items-start gap-3 mb-4">
              {flippedCards.includes(index) && (
                card.isAI ? (
                  <Sparkles className="w-6 h-6 text-secondary flex-shrink-0" />
                ) : (
                  <User className="w-6 h-6 text-primary flex-shrink-0" />
                )
              )}
              <p className="text-foreground italic">"{card.text}"</p>
            </div>
            
            {flippedCards.includes(index) && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className={`text-sm font-bold mb-2 ${card.isAI ? "text-secondary" : "text-primary"}`}>
                  {card.isAI ? "🤖 AI Generated" : "👤 Human Written"}
                </p>
                <p className="text-sm text-muted-foreground">{card.explanation}</p>
              </div>
            )}
          </Card>
        ))}
      </div>

      {allCardsFlipped && (
        <div className="flex justify-center animate-fade-in-up">
          <Button
            onClick={onComplete}
            size="lg"
            className="neon-border-magenta bg-secondary/20 hover:bg-secondary/30"
          >
            Continue to Next Stage
          </Button>
        </div>
      )}
    </div>
  );
};

export default Stage1;
