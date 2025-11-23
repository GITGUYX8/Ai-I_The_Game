import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@spot-ai/components/ui/button";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { Room, ContentPair, ChatMessage } from "./types";
import ChoicePhase from "./phases/ChoicePhase";
import RevealPhase from "./phases/RevealPhase";
import RatePhase from "./phases/RatePhase";
import DecisionPhase from "./phases/DecisionPhase";
import ScorePhase from "./phases/ScorePhase";
import GameOver from "./phases/GameOver";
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
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const isPlayer1 = room.player_1_id === playerId;
  const myRole = isPlayer1 ? room.player_1_role : room.player_2_role;
  const opponentRole = isPlayer1 ? room.player_2_role : room.player_1_role;

  useEffect(() => {
    const channel = supabase
      .channel(`room_${room.id}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'rooms',
          filter: `id=eq.${room.id}`
        },
        (payload) => {
          console.log('Room updated:', payload.new);
          setRoom(payload.new as Room);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
          filter: `room_id=eq.${room.id}`
        },
        (payload) => {
          console.log('New chat message:', payload.new);
          setMessages(prev => [...prev, payload.new as ChatMessage]);
        }
      )
      .subscribe((status) => {
        console.log('Realtime subscription status:', status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [room.id]);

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

  useEffect(() => {
    supabase
      .from('chat_messages')
      .select('*')
      .eq('room_id', room.id)
      .order('created_at', { ascending: true })
      .then(({ data }) => {
        if (data) setMessages(data as ChatMessage[]);
      });
  }, [room.id]);

  const getCurrentPhase = () => {
    const state = room.game_state;
    
    if (state === 'game_over') {
      return <GameOver room={room} isPlayer1={isPlayer1} />;
    }
    
    if (state.includes('_choice')) {
      return <ChoicePhase room={room} content={content} myRole={myRole} isPlayer1={isPlayer1} />;
    }
    
    if (state.includes('_reveal')) {
      return <RevealPhase room={room} content={content} myRole={myRole} opponentRole={opponentRole} isPlayer1={isPlayer1} />;
    }
    
    if (state.includes('_rate')) {
      return <RatePhase room={room} content={content} myRole={myRole} opponentRole={opponentRole} isPlayer1={isPlayer1} />;
    }
    
    if (state.includes('_decision')) {
      return <DecisionPhase room={room} myRole={myRole} isPlayer1={isPlayer1} />;
    }
    
    if (state.includes('_score')) {
      return <ScorePhase room={room} content={content} isPlayer1={isPlayer1} />;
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
            <div className="text-sm">
              <span className="font-semibold">Player:</span> {username}
            </div>
            <div className="text-sm">
              <span className="font-semibold">Round:</span> {room.current_round}/5
            </div>
            <div className="text-sm">
              <span className="font-semibold">You:</span> {myRole === 'human_thinker' ? '🧠 Human' : '🤖 AI Bot'}
            </div>
            <div className="text-sm">
              <span className="font-semibold">Score:</span> {isPlayer1 ? room.player_1_score : room.player_2_score}
            </div>
            <div className="text-sm">
              <span className="font-semibold">Trust:</span> {isPlayer1 ? room.player_1_trust : room.player_2_trust}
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
            myRole={myRole!} 
            messages={messages}
          />
        )}
      </main>
    </div>
  );
};

export default GameRoom;
