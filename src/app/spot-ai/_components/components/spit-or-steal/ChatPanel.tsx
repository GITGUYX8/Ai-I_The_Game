import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { Input } from "@spot-ai/components/ui/input";
import { Button } from "@spot-ai/components/ui/button";
import { Send } from "lucide-react";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { ChatMessage } from "./types";

interface ChatPanelProps {
  roomId: string;
  myCharacter: 'ai_bot' | 'human_player';
  myId: string;
}

const ChatPanel = ({ roomId, myCharacter, myId }: ChatPanelProps) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load initial messages
  useEffect(() => {
    console.log('Loading messages for room:', roomId);
    
    const loadMessages = async () => {
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('room_id', roomId)
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error loading messages:', error);
      } else {
        console.log('Loaded messages:', data);
        setMessages((data || []) as ChatMessage[]);
      }
      setIsLoading(false);
    };

    loadMessages();
  }, [roomId]);

  // Subscribe to new messages
  useEffect(() => {
    console.log('Setting up chat subscription for room:', roomId);

    const channel = supabase
      .channel(`chat:${roomId}`, {
        config: {
          broadcast: { self: true },
        },
      })
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
          filter: `room_id=eq.${roomId}`,
        },
        (payload) => {
          console.log('New message received:', payload);
          const newMessage = payload.new as ChatMessage;
          
          setMessages((current) => {
            // Check if message already exists
            const exists = current.some(msg => msg.id === newMessage.id);
            if (exists) {
              console.log('Message already exists, skipping');
              return current;
            }
            console.log('Adding new message to list');
            return [...current, newMessage];
          });
        }
      )
      .subscribe((status) => {
        console.log('Chat subscription status:', status);
      });

    return () => {
      console.log('Cleaning up chat subscription');
      supabase.removeChannel(channel);
    };
  }, [roomId]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const messageData = {
      room_id: roomId,
      sender_character: myCharacter,
      sender_id: myId,
      message: input.trim(),
    };

    console.log('Sending message:', messageData);
    setInput(''); // Clear input immediately for better UX

    const { data, error } = await supabase
      .from('chat_messages')
      .insert(messageData)
      .select()
      .single();

    if (error) {
      console.error('Error sending message:', error);
      alert(`Failed to send message: ${error.message}`);
      setInput(messageData.message); // Restore input on error
    } else {
      console.log('Message sent successfully:', data);
    }
  };

  return (
    <Card className="w-80 playful-card flex flex-col h-[calc(100vh-12rem)]">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">💬 Live Chat</CardTitle>
        <p className="text-xs text-muted-foreground">Bluff, bargain, deceive!</p>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4 p-4">
        <div className="flex-1 overflow-y-auto space-y-2 pr-2 bg-muted/20 rounded-lg p-2">
          {isLoading ? (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
              Loading messages...
            </div>
          ) : messages.length === 0 ? (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm text-center">
              No messages yet.<br/>Start chatting to deceive your opponent!
            </div>
          ) : (
            messages.map((msg) => {
              const isMe = msg.sender_id === myId;
              return (
                <div
                  key={msg.id}
                  className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-3 py-2 shadow-sm ${
                      isMe
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-background border border-border'
                    }`}
                  >
                    <div className={`text-xs mb-1 font-semibold ${isMe ? 'opacity-80' : 'text-muted-foreground'}`}>
                      {isMe ? 'You' : (msg.sender_character === 'ai_bot' ? '🤖 Opponent' : '👤 Opponent')}
                    </div>
                    <div className="text-sm break-words">{msg.message}</div>
                    <div className={`text-xs mt-1 ${isMe ? 'opacity-60' : 'text-muted-foreground'}`}>
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Type your message..."
            className="flex-1"
            disabled={isLoading}
          />
          <Button 
            size="icon" 
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            type="button"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChatPanel;
