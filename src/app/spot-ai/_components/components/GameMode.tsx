import SpitOrStealGame from "./spit-or-steal/SpitOrStealGame";

interface GameModeProps {
  onComplete: (score: number) => void;
  onBack: () => void;
}

const GameMode = ({ onBack }: GameModeProps) => {
  return <SpitOrStealGame onBack={onBack} />;
};

export default GameMode;
