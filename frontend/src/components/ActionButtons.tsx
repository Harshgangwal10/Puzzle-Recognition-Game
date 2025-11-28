import React from "react";

interface ActionButtonsProps {
  isSelectedMode: boolean;
  feedback: any;
  onSubmit: () => void;
  onHint: () => void;
  onRetry: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  isSelectedMode,
  feedback,
  onSubmit,
  onHint,
  onRetry,
}) => {
  const hasErrors = feedback && (feedback.incorrect.length + feedback.missed.length > 0);

  return (
    <div className="button-group">
      {isSelectedMode && !feedback && (
        <>
          <button className="btn btn-primary" onClick={onSubmit}>
            Submit Answer
          </button>

          <button className="btn btn-secondary" onClick={onHint}>
            Show Hint
          </button>
        </>
      )}

      {hasErrors && (
        <button className="btn btn-primary" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ActionButtons;
