import { useState, useEffect } from "react";
import { Grid } from "./Grid";
import FeedbackPanel from "./FeedbackPanel";
import LevelInfo from "./LevelInfo";
import ActionButtons from "./ActionButtons";
import {
  levels,
  getFlashingSquares,
  calculateFeedback,
} from "../utils/gameRules";
import "./Game.css";

export const Game: React.FC = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [flashingSquares, setFlashingSquares] = useState<Set<number>>(
    new Set()
  );
  const [selectedSquares, setSelectedSquares] = useState<Set<number>>(
    new Set()
  );
  const [isFlashing, setIsFlashing] = useState(false);
  const [isSelectedMode, setIsSelectedMode] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(0);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    startLevel();
  }, [currentLevel]);

  // Controls the 10-second flashing phase

  useEffect(() => {
    if (!isFlashing) return;
    const interval = setInterval(() => setTimer((t) => t + 1), 1000);
    const timeout = setTimeout(() => {
      setIsFlashing(false);
      setIsSelectedMode(true);
      setTimer(0);
    }, 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [isFlashing]);

  const startLevel = () => {
    // Generating flashing pattern for this level

    setFlashingSquares(getFlashingSquares(currentLevel));
    setSelectedSquares(new Set());
    setFeedback(null);
    setIsSelectedMode(false);
    setShowHint(false);
    setTimer(0);
    setTimeout(() => setIsFlashing(true), 500);
  };

  // handle sumbit
  const handleSubmit = () => {
    const result = calculateFeedback(selectedSquares, flashingSquares);
    setFeedback(result);

    const perfect = result.incorrect.length === 0 && result.missed.length === 0;

    if (perfect) {
      setScore((prev) => prev + 100);
      setIsSelectedMode(false);
       setTimeout(() => {
        currentLevel < levels.length - 1
          ? setCurrentLevel((lvl) => lvl + 1)
          : alert("Congratulations! You completed all levels!");
      }, 2000);
    }
  };

  const progressPercentage = ((currentLevel + 1) / levels.length) * 100;

  return (
    <div className="game-container">
      {/* Header */}

      <div className="game-header">
        <h1>Pattern Recognition Game</h1>
        <div className="score-display">Score: {score}</div>
      </div>

      {/* Progress Bar */}

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Level Info */}

      <LevelInfo
        level={levels[currentLevel]}
        levelNumber={currentLevel}
        isFlashing={isFlashing}
        isSelectedMode={isSelectedMode}
        timer={timer}
        feedback={feedback}
        showHint={showHint}
      />

      {/* Grid */}

      <Grid
        flashingSquares={flashingSquares}
        selectedSquares={selectedSquares}
        isFlashing={isFlashing}
        isSelecting={isSelectedMode}
        onSquareClick={(i) => {
          if (!isSelectedMode) return;
          setSelectedSquares((prev) => {
            const setNew = new Set(prev);
            setNew.has(i) ? setNew.delete(i) : setNew.add(i);
            return setNew;
          });
        }}
        feedback={feedback}
      />

      {/* Feedback Panel */}

      {feedback && <FeedbackPanel feedback={feedback} />}

      {/* Action Buttons */}

      <ActionButtons
        isSelectedMode={isSelectedMode}
        feedback={feedback}
        onSubmit={handleSubmit}
        onHint={() => setShowHint(true)}
        onRetry={startLevel}
      />
    </div>
  );
};
