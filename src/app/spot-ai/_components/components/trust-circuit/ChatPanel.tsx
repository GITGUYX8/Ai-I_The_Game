import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { Input } from "@spot-ai/components/ui/input";
import { Button } from "@spot-ai/components/ui/button";
import { Send } from "lucide-react";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { ChatMessage } from "./types";

interface ChatPanelProps {
  roomId: string;
  myRole: 'human_thinker' | 'ai_bot';
  messages: ChatMessage[];
}

const ChatPanel = ({ roomId, myRole, messages }: ChatPanelProps) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const { error } = await supabase.from('chat_messages').insert({
      room_id: roomId,
      sender_role: myRole,
      message: input.trim()
    });

    if (error) {
      console.error('Error sending message:', error);
    } else {
      console.log('Message sent successfully');
    }

    setInput('');
  };

  return (
    <Card className="w-80 playful-card flex flex-col h-[calc(100vh-12rem)]">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Live Chat</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4 p-4">
        <div className="flex-1 overflow-y-auto space-y-2 pr-2">
          {messages.map((msg) => {
            const isMe = msg.sender_role === myRole;
            return (
              <div
                key={msg.id}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 ${
                    isMe
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <div className="text-xs opacity-70 mb-1">
                    {msg.sender_role === 'human_thinker' ? '🧠 Human' : '🤖 AI Bot'}
                  </div>
                  <div className="text-sm">{msg.message}</div>
                </div>
              </div>
            );
          })}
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
            placeholder="Type a message..."
            className="flex-1"
          />
          <Button 
            size="icon" 
            onClick={sendMessage}
            disabled={!input.trim()}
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
