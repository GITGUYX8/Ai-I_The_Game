export interface Room {
  id: string;
  room_code: string;
  game_state: string;
  player_1_id: string | null;
  player_2_id: string | null;
  player_1_character: 'ai_bot' | 'human_player' | null;
  player_2_character: 'ai_bot' | 'human_player' | null;
  player_1_score: number;
  player_2_score: number;
  current_round: number;
  round_data: RoundData;
}

export interface RoundData {
  content_id?: number;
  p1_answer?: 'ai' | 'human';
  p2_answer?: 'ai' | 'human';
  p1_is_correct?: boolean;
  p2_is_correct?: boolean;
  p1_prediction?: 'correct' | 'incorrect';
  p2_prediction?: 'correct' | 'incorrect';
}

export interface ContentPair {
  id: number;
  round_type: string;
  content_a: string;
  content_b: string;
  human_content: 'a' | 'b';
  ai_content: 'a' | 'b';
  correct_answer: 'ai' | 'human';
}

export interface ChatMessage {
  id: string;
  room_id: string;
  sender_character: 'ai_bot' | 'human_player';
  message: string;
  created_at: string;
}
