import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@spot-ai/components/ui/button";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { Room, ContentPair } from "./types";
import QuestionPhase from "./QuestionPhase";
import RevealPhase from "./RevealPhase";
import PredictionPhase from "./PredictionPhase";
import ScorePhase from "./ScorePhase";
import GameOver from "./GameOver";
import ChatPanel from "./ChatPanel";

interface GameRoomProps {
  room: Room;
  playerId: string;
  onBack: () => void;
  username: string;
}

const GameRoom = ({ room: initialRoom, playerId, onBack, username }: GameRoomProps) => {
  const [room, setRoom] = useState<Room>(initialRoom);
  const [content, setContent] = useState<ContentPair | null>(null);

  const isPlayer1 = room.player_1_id === playerId;
  const myCharacter = isPlayer1 ? room.player_1_character : room.player_2_character;
  const opponentCharacter = isPlayer1 ? room.player_2_character : room.player_1_character;

  console.log('=== GAME ROOM STATE ===');
  console.log('Current Game State:', room.game_state);
  console.log('Current Round:', room.current_round);
  console.log('Round Data:', room.round_data);
  console.log('Is Player 1:', isPlayer1);
  console.log('My Character:', myCharacter);

  useEffect(() => {
    console.log('Setting up room update subscription for room:', room.id);
    
    const channel = supabase
      .channel(`room_${room.id}`, {
        config: {
          broadcast: { self: true },
        },
      })
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'rooms',
          filter: `id=eq.${room.id}`
        },
        (payload) => {
          console.log('🔔 Room updated via realtime:', payload.new);
          const newRoom = payload.new as Room;
          console.log('New game state:', newRoom.game_state);
          console.log('New round data:', newRoom.round_data);
          setRoom(newRoom);
        }
      )
      .subscribe((status) => {
        console.log('Room subscription status:', status);
        if (status === 'SUBSCRIBED') {
          console.log('✅ Successfully subscribed to room updates!');
        }
      });

    return () => {
      console.log('Cleaning up room subscription');
      supabase.removeChannel(channel);
    };
  }, [room.id]);

  // Add polling as backup if realtime fails
  useEffect(() => {
    const pollInterval = setInterval(async () => {
      console.log('🔄 Polling for room updates...');
      const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .eq('id', room.id)
        .single();
      
      if (data && !error) {
        const newRoom = data as Room;
        if (JSON.stringify(newRoom.round_data) !== JSON.stringify(room.round_data) ||
            newRoom.game_state !== room.game_state) {
          console.log('🔄 Detected changes via polling, updating room state');
          setRoom(newRoom);
        }
      }
    }, 2000); // Poll every 2 seconds

    return () => clearInterval(pollInterval);
  }, [room.id, room.round_data, room.game_state]);

  useEffect(() => {
    if (room.round_data?.content_id) {
      supabase
        .from('content_pairs')
        .select('*')
        .eq('id', room.round_data.content_id)
        .single()
        .then(({ data }) => {
          if (data) setContent(data as ContentPair);
        });
    }
  }, [room.round_data?.content_id]);

  const getCurrentPhase = () => {
    const state = room.game_state;
    
    if (state === 'game_over') {
      return <GameOver room={room} isPlayer1={isPlayer1} onBack={onBack} />;
    }
    
    if (state.includes('_question')) {
      return <QuestionPhase room={room} content={content} myCharacter={myCharacter} isPlayer1={isPlayer1} />;
    }
    
    if (state.includes('_reveal')) {
      return <RevealPhase room={room} content={content} isPlayer1={isPlayer1} />;
    }
    
    if (state.includes('_prediction')) {
      return <PredictionPhase room={room} isPlayer1={isPlayer1} />;
    }
    
    if (state.includes('_score')) {
      return <ScorePhase room={room} isPlayer1={isPlayer1} />;
    }
    
    return <div className="text-center text-muted-foreground">Loading...</div>;
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/5 to-secondary/5">
      <header className="border-b border-border backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={onBack}
            className="hover:bg-primary/10"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>

          <div className="flex items-center gap-4">
            <div className="text-sm bg-primary/10 px-3 py-1 rounded-full">
              <span className="font-semibold">{isPlayer1 ? room.player_1_username : room.player_2_username}</span>
            </div>
            <div className="text-sm">
              <span className="font-semibold">Round:</span> {room.current_round}/5
            </div>
            <div className="text-sm">
              <span className="font-semibold">Character:</span> {myCharacter === 'ai_bot' ? '🤖 AI Bot' : '👤 Human'}
            </div>
            <div className="text-sm bg-primary/20 px-3 py-1 rounded-full">
              <span className="font-semibold">Score:</span> {isPlayer1 ? room.player_1_score : room.player_2_score}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8 flex gap-4">
        <div className="flex-1">
          {getCurrentPhase()}
        </div>
        
        {!room.game_state.includes('game_over') && (
          <ChatPanel 
            roomId={room.id} 
            myCharacter={myCharacter!} 
            myId={playerId}
          />
        )}
      </main>
    </div>
  );
};

export default GameRoom;
