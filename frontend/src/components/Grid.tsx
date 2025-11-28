import { useEffect, useState } from "react";
import "./Grid.css";

interface GridProps {
  flashingSquares: Set<number>;
  selectedSquares: Set<number>;
  isFlashing: boolean;
  isSelecting: boolean;
  onSquareClick: (index: number) => void;
  feedback: {
    correct: number[];
    missed: number[];
    incorrect: number[];
  } | null;
}

export const Grid: React.FC<GridProps> = ({
  flashingSquares,
  selectedSquares,
  isFlashing,
  isSelecting,
  onSquareClick,
  feedback,
}) => {
  // this is for on/off states every 1 sec
  const [flashOn, setFlashOn] = useState(false);

  useEffect(() => {
    if (!isFlashing) {
      setFlashOn(false);
      return;
    }

    const interval = setInterval(() => {
      setFlashOn((prev) => !prev);
    }, 1000);

    return () => clearInterval(interval);
  }, [isFlashing]);

  const getSquareClass = (index: number): string => {
    const classes = ["grid-square"];

    if (isFlashing && flashOn && flashingSquares.has(index)) {
      classes.push("flashing");
    }

    if (isSelecting && selectedSquares.has(index)) {
      classes.push("selected");
    }

    // Feedback after submission

    if (feedback) {
      if (feedback.correct.includes(index)) {
        classes.push("feedback-correct");
      } else if (feedback.incorrect.includes(index)) {
        classes.push("feedback-incorrect");
      } else if (feedback.missed.includes(index)) {
        classes.push("feedback-missed");
      }
    }

    return classes.join(" ");
  };

  return (
    <div className="grid-container">
      {/* Render (5×5 grid) */}
      {Array.from({ length: 25 }, (_, index) => (
        <div
          key={index}
          className={getSquareClass(index)}
          onClick={() => isSelecting && onSquareClick(index)}
        >
      
          {feedback && feedback.missed.includes(index) && (
            <span className="missed-indicator">?</span>
          )}
        </div>
      ))}
    </div>
  );
};
