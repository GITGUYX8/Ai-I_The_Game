import { useState, useEffect } from "react";
import { Button } from "@spot-ai/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@spot-ai/components/ui/card";
import { Input } from "@spot-ai/components/ui/input";
import { Label } from "@spot-ai/components/ui/label";
import { ArrowLeft, Users, Copy, Check, Bot, UserCircle2 } from "lucide-react";
import { useToast } from "@spot-ai/hooks/use-toast";
import { supabase } from "@spot-ai/integrations/supabase/client";
import type { Room } from "./types";
import GameRoom from "./GameRoom";

interface SpitOrStealGameProps {
  onBack: () => void;
}

const generateRoomCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

const SpitOrStealGame = ({ onBack }: SpitOrStealGameProps) => {
  const { toast } = useToast();
  const [mode, setMode] = useState<'menu' | 'character-select' | 'create' | 'join' | 'playing'>('menu');
  const [roomCode, setRoomCode] = useState('');
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);
  const [copied, setCopied] = useState(false);
  const [guestId] = useState<string>(() => `guest_${Math.random().toString(36).substr(2, 9)}`);
  const [username, setUsername] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState<'ai_bot' | 'human_player' | null>(null);
  const [creatingRoom, setCreatingRoom] = useState(false);

  // Check if Supabase is configured
  if (!supabase) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/5 to-secondary/5">
        <header className="border-b border-border backdrop-blur-sm bg-background/80">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Button
              variant="ghost"
              onClick={onBack}
              className="hover:bg-primary/10"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </Button>
          </div>
        </header>
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="playful-card max-w-md w-full">
            <CardHeader>
              <CardTitle className="text-3xl text-center gradient-text">
                Supabase Not Configured
              </CardTitle>
              <CardDescription className="text-center">
                This game requires Supabase to be set up
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                To play Spot AI games, you need to configure Supabase credentials in your <code className="bg-muted px-2 py-1 rounded">.env.local</code> file:
              </p>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• <code className="bg-muted px-2 py-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code></li>
                <li>• <code className="bg-muted px-2 py-1 rounded">NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code></li>
              </ul>
              <p className="text-sm text-muted-foreground">
                Try the other games (Prompt Battle or Puzzle Lab) which don't require Supabase!
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const createRoom = async () => {
    if (!username.trim()) {
      toast({
        title: "Enter your name",
        description: "Please enter a username to continue",
        variant: "destructive"
      });
      return;
    }

    if (!selectedCharacter) {
      toast({
        title: "Select a character",
        description: "Please choose your character type",
        variant: "destructive"
      });
      return;
    }

    setCreatingRoom(true);
    const code = generateRoomCode();

    console.log('Creating room with:', { code, guestId, username, selectedCharacter });

    const { data, error } = await supabase
      .from('rooms')
      .insert({
        room_code: code,
        player_1_id: guestId,
        player_1_username: username.trim(),
        player_1_character: selectedCharacter,
        game_state: 'lobby'
      })
      .select()
      .single();

    console.log('Room creation result:', { data, error });

    if (error) {
      console.error('Room creation error:', error);
      toast({
        title: "Error",
        description: `Failed to create room: ${error.message}`,
        variant: "destructive"
      });
      setCreatingRoom(false);
      return;
    }

    setCurrentRoom(data as Room);
    setRoomCode(code);
    setMode('create');
    setCreatingRoom(false);
  };

  const joinRoom = async () => {
    if (!username.trim()) {
      toast({
        title: "Enter your name",
        description: "Please enter a username to continue",
        variant: "destructive"
      });
      return;
    }

    if (!selectedCharacter) {
      toast({
        title: "Select a character",
        description: "Please choose your character type",
        variant: "destructive"
      });
      return;
    }

    if (!roomCode.trim()) {
      toast({
        title: "Error",
        description: "Please enter a room code",
        variant: "destructive"
      });
      return;
    }

    const { data: room, error } = await supabase
      .from('rooms')
      .select('*')
      .eq('room_code', roomCode.toUpperCase())
      .maybeSingle();

    if (error || !room) {
      toast({
        title: "Error",
        description: "Room not found",
        variant: "destructive"
      });
      return;
    }

    if (room.player_2_id) {
      toast({
        title: "Error",
        description: "Room is full",
        variant: "destructive"
      });
      return;
    }

    // Fetch first content pair - ROUND 1: IMAGE
    const { data: content, error: contentError } = await supabase
      .from('content_pairs')
      .select('*')
      .eq('round_type', 'image')
      .limit(1)
      .maybeSingle();

    if (!content) {
      toast({
        title: "Error",
        description: "No image content available. Please add images to the database.",
        variant: "destructive"
      });
      return;
    }

    const { data: updatedRoom, error: updateError } = await supabase
      .from('rooms')
      .update({
        player_2_id: guestId,
        player_2_username: username.trim(),
        player_2_character: selectedCharacter,
        current_round: 1,
        game_state: 'round_1_question',
        round_data: {
          content_id: content.id,
          used_content_ids: [content.id]
        }
      })
      .eq('id', room.id)
      .select()
      .single();

    if (updateError) {
      toast({
        title: "Error",
        description: "Failed to join room",
        variant: "destructive"
      });
      return;
    }

    setCurrentRoom(updatedRoom as Room);
    setMode('playing');
  };

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Copied!",
      description: "Room code copied to clipboard"
    });
  };

  useEffect(() => {
    if (!currentRoom) return;

    const channel = supabase
      .channel(`room_${currentRoom.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'rooms',
          filter: `id=eq.${currentRoom.id}`
        },
        (payload) => {
          if (payload.eventType === 'UPDATE') {
            setCurrentRoom(payload.new as Room);
            if (payload.new.game_state === 'round_1_question' && mode === 'create') {
              setMode('playing');
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentRoom?.id, mode]);

  // Playing mode
  if (mode === 'playing' && currentRoom) {
    return <GameRoom room={currentRoom} playerId={guestId} onBack={onBack} username={username} />;
  }

  // Waiting for player 2
  if (mode === 'create' && currentRoom) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/5 to-secondary/5">
        <header className="border-b border-border backdrop-blur-sm bg-background/80">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Button
              variant="ghost"
              onClick={onBack}
              className="hover:bg-primary/10"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </Button>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Playing as: {username}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="playful-card max-w-md w-full">
            <CardHeader>
              <CardTitle className="text-3xl text-center gradient-text">
                Waiting for Player 2...
              </CardTitle>
              <CardDescription className="text-center">
                Share this code with your opponent
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-2">
                <Input
                  value={roomCode}
                  readOnly
                  className="text-center text-2xl font-bold tracking-widest"
                />
                <Button
                  size="icon"
                  onClick={copyRoomCode}
                  className="shrink-0"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>

              <div className="animate-pulse flex justify-center">
                <Users className="w-16 h-16 text-primary" />
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm text-center">
                  <span className="font-semibold">Your Character:</span>{' '}
                  {selectedCharacter === 'ai_bot' ? '🤖 AI Bot Character' : '👤 Human Player Character'}
                </p>
              </div>

              <p className="text-center text-sm text-muted-foreground">
                Game will start automatically when player 2 joins
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  // Character Selection for Join
  if (mode === 'character-select') {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/5 to-secondary/5">
        <header className="border-b border-border backdrop-blur-sm bg-background/80">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Button
              variant="ghost"
              onClick={() => setMode('menu')}
              className="hover:bg-primary/10"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </Button>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Playing as: {username}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="playful-card max-w-2xl w-full">
            <CardHeader>
              <CardTitle className="text-3xl text-center gradient-text">
                Choose Your Character
              </CardTitle>
              <CardDescription className="text-center text-lg">
                Select who you want to play as
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <Card
                  className={`cursor-pointer transition-all hover:scale-105 ${selectedCharacter === 'ai_bot' ? 'ring-2 ring-primary' : ''
                    }`}
                  onClick={() => setSelectedCharacter('ai_bot')}
                >
                  <CardContent className="p-6 text-center">
                    <Bot className="w-20 h-20 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl font-bold mb-2">🤖 AI Bot Character</h3>
                    <p className="text-sm text-muted-foreground">
                      Play as the AI persona. Analyze patterns and make logical decisions.
                    </p>
                  </CardContent>
                </Card>

                <Card
                  className={`cursor-pointer transition-all hover:scale-105 ${selectedCharacter === 'human_player' ? 'ring-2 ring-primary' : ''
                    }`}
                  onClick={() => setSelectedCharacter('human_player')}
                >
                  <CardContent className="p-6 text-center">
                    <UserCircle2 className="w-20 h-20 mx-auto mb-4 text-secondary" />
                    <h3 className="text-xl font-bold mb-2">👤 Human Player Character</h3>
                    <p className="text-sm text-muted-foreground">
                      Play as the human persona. Use intuition and creativity.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-3">
                <Label htmlFor="roomCode">Room Code</Label>
                <Input
                  id="roomCode"
                  placeholder="Enter 6-character code (e.g., AB12CD)"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                  maxLength={6}
                  className="text-center text-xl font-bold tracking-widest uppercase"
                />
              </div>

              <Button
                onClick={joinRoom}
                disabled={!selectedCharacter || !roomCode.trim()}
                size="lg"
                className="w-full"
              >
                Join Game
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  // Main menu
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/5 to-secondary/5">
      <header className="border-b border-border backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={onBack}
            className="hover:bg-primary/10"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          {username && (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Playing as: {username}</span>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-5xl w-full space-y-8">
          <div className="text-center space-y-4 animate-fade-in-up">
            <h2 className="text-6xl font-bold gradient-text">SPIT OR STEAL</h2>
            <p className="text-3xl font-bold text-primary">The Truth</p>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A strategic multiplayer deception game. Detect AI vs Human content, predict your opponent, and mind-game each other.
            </p>
          </div>

          {/* Username input if not set */}
          {!username ? (
            <Card className="playful-card max-w-md mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl text-center gradient-text">
                  Enter Your Name
                </CardTitle>
                <CardDescription className="text-center">
                  Choose a username to get started
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    placeholder="Your username (e.g., Player1)"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    maxLength={20}
                    className="text-center text-lg"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && username.trim()) {
                        // Just triggers the button click logic
                        e.preventDefault();
                      }
                    }}
                  />
                </div>
                <Button
                  onClick={() => {
                    if (username.trim()) {
                      toast({
                        title: "Welcome!",
                        description: `Ready to play as ${username}`
                      });
                    }
                  }}
                  className="w-full"
                  size="lg"
                  disabled={!username.trim()}
                >
                  Continue
                </Button>
              </CardContent>
            </Card>
          ) : !selectedCharacter ? (
            // Character Selection
            <Card className="playful-card max-w-3xl mx-auto">
              <CardHeader>
                <CardTitle className="text-3xl text-center gradient-text">
                  Choose Your Character
                </CardTitle>
                <CardDescription className="text-center text-lg">
                  Select who you want to play as
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card
                    className={`cursor-pointer transition-all hover:scale-105 ${selectedCharacter === 'ai_bot' ? 'ring-2 ring-primary' : ''
                      }`}
                    onClick={() => setSelectedCharacter('ai_bot')}
                  >
                    <CardContent className="p-8 text-center">
                      <Bot className="w-24 h-24 mx-auto mb-4 text-primary" />
                      <h3 className="text-2xl font-bold mb-3">🤖 AI Bot</h3>
                      <p className="text-muted-foreground">
                        Play as the AI persona. Analyze patterns and make logical decisions.
                      </p>
                    </CardContent>
                  </Card>

                  <Card
                    className={`cursor-pointer transition-all hover:scale-105 ${selectedCharacter === 'human_player' ? 'ring-2 ring-primary' : ''
                      }`}
                    onClick={() => setSelectedCharacter('human_player')}
                  >
                    <CardContent className="p-8 text-center">
                      <UserCircle2 className="w-24 h-24 mx-auto mb-4 text-secondary" />
                      <h3 className="text-2xl font-bold mb-3">👤 Human Player</h3>
                      <p className="text-muted-foreground">
                        Play as the human persona. Use intuition and creativity.
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Button
                  onClick={() => {
                    if (selectedCharacter) {
                      toast({
                        title: "Character Selected!",
                        description: `You're playing as ${selectedCharacter === 'ai_bot' ? 'AI Bot' : 'Human Player'}`
                      });
                    }
                  }}
                  disabled={!selectedCharacter}
                  size="lg"
                  className="w-full"
                >
                  Confirm Character
                </Button>
              </CardContent>
            </Card>
          ) : (
            // Create or Join
            <div className="grid md:grid-cols-2 gap-6">
              <Card
                className="playful-card cursor-pointer group hover:scale-105 transition-transform"
                onClick={createRoom}
              >
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Create Room</CardTitle>
                  <CardDescription>
                    Start a new game and invite an opponent
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>🎮 Host a new game session</li>
                    <li>🔗 Get a shareable room code</li>
                    <li>👥 Wait for opponent to join</li>
                    <li>🚀 Auto-start when ready</li>
                  </ul>
                  {creatingRoom && (
                    <p className="text-sm text-primary mt-4">Creating room...</p>
                  )}
                </CardContent>
              </Card>

              <Card
                className="playful-card cursor-pointer group hover:scale-105 transition-transform"
                onClick={() => setMode('character-select')}
              >
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Join Room</CardTitle>
                  <CardDescription>
                    Enter a code and challenge a friend
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>🔑 Enter the 6-character code</li>
                    <li>🎭 Choose your character</li>
                    <li>🎯 Start playing immediately</li>
                    <li>💬 Chat and deceive!</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Game Rules */}
          {username && selectedCharacter && (
            <Card className="playful-card max-w-3xl mx-auto bg-muted/50">
              <CardHeader>
                <CardTitle className="text-xl text-center">🎮 How to Play</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <h4 className="font-bold mb-2">1️⃣ Question Phase</h4>
                    <p className="text-muted-foreground">Both identify if content is AI or Human-generated</p>
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold mb-2">2️⃣ Prediction Phase</h4>
                    <p className="text-muted-foreground">Predict if opponent got it right or wrong</p>
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold mb-2">3️⃣ Score</h4>
                    <p className="text-muted-foreground">Both correct: +1 each | One correct: +2 | Both wrong: 0</p>
                  </div>
                </div>
                <p className="text-center text-xs text-muted-foreground italic pt-4">
                  💡 Use chat to bluff, bargain, and deceive your opponent!
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default SpitOrStealGame;
