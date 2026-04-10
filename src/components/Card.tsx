import { useState, type JSX } from "react";

export default function Card(): JSX.Element {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className={`flip-card ${isFlipped ? "flipped" : ""}`}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className="flip-card-inner">
        <div className="flip-card-front">?</div>
        <div className="flip-card-back">Yes</div>
      </div>
    </div>
  );
}
