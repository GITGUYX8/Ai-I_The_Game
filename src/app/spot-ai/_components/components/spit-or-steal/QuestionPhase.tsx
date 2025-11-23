import { useState } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { Brain, Bot } from "lucide-react";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { Room, ContentPair } from "./types";

interface QuestionPhaseProps {
  room: Room;
  content: ContentPair | null;
  myCharacter: 'ai_bot' | 'human_player' | null;
  isPlayer1: boolean;
}

const QuestionPhase = ({ room, content, myCharacter, isPlayer1 }: QuestionPhaseProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<'ai' | 'human' | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [localAnswered, setLocalAnswered] = useState(false);

  const myAnswerKey = isPlayer1 ? 'p1_answer' : 'p2_answer';
  const hasAnswered = localAnswered || room.round_data?.[myAnswerKey];

  const handleSubmit = async () => {
    if (!selectedAnswer || submitting) return;

    console.log('=== SUBMITTING ANSWER ===');
    console.log('Room ID:', room.id);
    console.log('Selected Answer:', selectedAnswer);
    console.log('Is Player 1:', isPlayer1);
    console.log('My Answer Key:', myAnswerKey);
    console.log('Current Round Data:', room.round_data);

    setSubmitting(true);

    // Build the updated round_data with the new answer
    const updatedRoundData = {
      ...room.round_data,
      [myAnswerKey]: selectedAnswer
    };

    console.log('Updated Round Data:', updatedRoundData);

    const updateData: any = {
      round_data: updatedRoundData
    };

    // Check if both players have answered
    const otherAnswerKey = isPlayer1 ? 'p2_answer' : 'p1_answer';
    const otherPlayerAnswered = room.round_data?.[otherAnswerKey];

    console.log('Other player answered:', otherPlayerAnswered);

    if (otherPlayerAnswered) {
      // Both answered, move to reveal phase
      console.log('Both players answered! Moving to reveal phase');
      updateData.game_state = `round_${room.current_round}_reveal`;
      
      // Calculate correctness using the updated round data
      const correctAnswer = content?.correct_answer;
      const p1Answer = isPlayer1 ? selectedAnswer : room.round_data.p1_answer;
      const p2Answer = isPlayer1 ? room.round_data.p2_answer : selectedAnswer;
      
      console.log('Correct Answer:', correctAnswer);
      console.log('P1 Answer:', p1Answer);
      console.log('P2 Answer:', p2Answer);
      
      updateData.round_data.p1_is_correct = p1Answer === correctAnswer;
      updateData.round_data.p2_is_correct = p2Answer === correctAnswer;
      
      console.log('P1 Correct:', updateData.round_data.p1_is_correct);
      console.log('P2 Correct:', updateData.round_data.p2_is_correct);
    }

    console.log('Final Update Data:', JSON.stringify(updateData, null, 2));

    const { data, error } = await supabase
      .from('rooms')
      .update(updateData)
      .eq('id', room.id)
      .select();

    if (error) {
      console.error('❌ Error submitting answer:', error);
      alert(`Failed to submit answer: ${error.message}`);
      setSubmitting(false);
      return;
    }
    
    console.log('✅ Answer submitted successfully:', data);
    
    // Update local state immediately so UI updates right away
    setLocalAnswered(true);
    setSubmitting(false);
  };

  if (!content) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Loading content...</p>
      </div>
    );
  }

  // Render content based on type
  const renderContent = () => {
    const contentUrl = content.content_a;

    if (content.round_type === 'image') {
      return (
        <div className="bg-muted rounded-lg overflow-hidden flex items-center justify-center min-h-[300px] max-h-[500px]">
          <img 
            src={contentUrl} 
            alt="Content to identify" 
            className="w-full h-full object-contain"
            onError={(e) => {
              console.error('Image failed to load:', contentUrl);
              e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23333" width="400" height="300"/%3E%3Ctext fill="%23fff" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EImage not found%3C/text%3E%3C/svg%3E';
            }}
          />
        </div>
      );
    }

    if (content.round_type === 'video') {
      return (
        <div className="bg-muted rounded-lg overflow-hidden">
          <video 
            src={contentUrl}
            controls
            autoPlay
            loop
            muted
            playsInline
            className="w-full max-h-[500px]"
            onError={(e) => {
              console.error('Video failed to load:', contentUrl);
            }}
          >
            <source src={contentUrl} type="video/mp4" />
            <source src={contentUrl} type="video/quicktime" />
            <source src={contentUrl} type="video/webm" />
            Your browser does not support the video tag.
          </video>
        </div>
      );
    }

    // Default to text
    return (
      <div className="bg-muted p-6 rounded-lg">
        <p className="text-lg whitespace-pre-wrap">{contentUrl}</p>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <Card className="playful-card">
        <CardHeader>
          <CardTitle className="text-3xl gradient-text text-center">
            AI or Human?
          </CardTitle>
          <CardDescription className="text-center text-lg">
            You're playing as: {myCharacter === 'ai_bot' ? '🤖 AI Bot Character' : '👤 Human Player Character'}
          </CardDescription>
          <div className="text-center">
            <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-sm font-semibold">
              {content.round_type === 'image' ? '🖼️ Image Round' : 
               content.round_type === 'video' ? '🎬 Video Round' : 
               '📝 Text Round'}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Content Display */}
          {renderContent()}

          {/* Question */}
          <div className="text-center">
            <h3 className="text-xl font-bold mb-4">
              {content.round_type === 'image' 
                ? 'Is this image AI-generated or Human-created?' 
                : content.round_type === 'video'
                ? 'Is this video AI-generated or Human-filmed?'
                : 'Is this content AI-generated or Human-generated?'}
            </h3>
          </div>

          {/* Answer Options */}
          {!hasAnswered ? (
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant={selectedAnswer === 'ai' ? 'default' : 'outline'}
                size="lg"
                onClick={() => setSelectedAnswer('ai')}
                className="h-24 text-lg"
              >
                <Bot className="w-8 h-8 mr-2" />
                AI-Generated
              </Button>
              <Button
                variant={selectedAnswer === 'human' ? 'default' : 'outline'}
                size="lg"
                onClick={() => setSelectedAnswer('human')}
                className="h-24 text-lg"
              >
                <Brain className="w-8 h-8 mr-2" />
                Human-Generated
              </Button>
            </div>
          ) : (
            <div className="text-center p-6 bg-primary/10 rounded-lg">
              <p className="text-lg font-semibold">✓ Answer submitted!</p>
              <p className="text-muted-foreground mt-2">
                Waiting for opponent...
              </p>
            </div>
          )}

          {/* Submit Button */}
          {!hasAnswered && (
            <>
              <Button
                onClick={handleSubmit}
                disabled={!selectedAnswer || submitting}
                size="lg"
                className="w-full"
              >
                {submitting ? 'Submitting...' : 'Submit Answer'}
              </Button>
              
              {/* Debug Info */}
              <div className="text-xs text-muted-foreground text-center space-y-1">
                <p>Room ID: {room.id.slice(0, 8)}...</p>
                <p>Answer Key: {myAnswerKey}</p>
                <p>Has Answered: {hasAnswered ? 'Yes' : 'No'}</p>
                <p>Round Data: {JSON.stringify(room.round_data)}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Round Info */}
      <div className="text-center text-sm text-muted-foreground">
        <p>Round {room.current_round} of 5</p>
        <p className="text-xs mt-1">
          {room.current_round <= 2 && '🖼️ Image Rounds'}
          {room.current_round >= 3 && room.current_round <= 4 && '🎬 Video Rounds'}
          {room.current_round === 5 && '📝 Text Round'}
        </p>
      </div>
    </div>
  );
};

export default QuestionPhase;
