import React from "react";

interface FeedbackPanelProps {
  feedback: {
    correct: number[];
    incorrect: number[];
    missed: number[];
  };
}

const FeedbackPanel: React.FC<FeedbackPanelProps> = ({ feedback }) => {
  const perfect =
    feedback.incorrect.length === 0 && feedback.missed.length === 0;

  return (
    <div className="feedback-panel">
      <div className="feedback-stats">
        <div className="stat-item correct">
          {feedback.correct.length} Correct
        </div>
        <div className="stat-item incorrect">
          {feedback.incorrect.length} Wrong
        </div>
        <div className="stat-item missed">
           {feedback.missed.length} Missed
        </div>
      </div>

      {perfect ? (
        <div className="success-message">Perfect! Moving to next level...</div>
      ) : (
        <div className="error-message">Not quite right. Try again!</div>
      )}
    </div>
  );
};

export default FeedbackPanel;
