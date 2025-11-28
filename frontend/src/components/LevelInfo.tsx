import React from "react";
import type { Level } from '../types/Game.ts'

interface LevelInfoProps {
  level: Level;
  levelNumber: number;
  isFlashing: boolean;
  isSelectedMode: boolean;
  timer: number;
  feedback: any;
  showHint: boolean;
}

const LevelInfo: React.FC<LevelInfoProps> = ({
  level,
  levelNumber,
  isFlashing,
  isSelectedMode,
  timer,
  feedback,
  showHint,
}) => {
  return (
    <div className="level-info">
      <h2>
        Level {levelNumber + 1}: {level.name}
      </h2>

      {!isFlashing && !isSelectedMode && !feedback && (
        <p className="level-instruction">Watch carefully as the squares flash...</p>
      )}

      {isFlashing && (
        <p className="level-instruction">
          Observe the pattern... ({10 - timer}s remaining)
        </p>
      )}

      {isSelectedMode && !feedback && (
        <p className="level-instruction">Select the squares that were flashing</p>
      )}

      {showHint && (
        <div className="hint-box">
           Hint: {level.description}
        </div>
      )}
    </div>
  );
};

export default LevelInfo;
