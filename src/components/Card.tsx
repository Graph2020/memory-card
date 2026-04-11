import { type JSX } from "react";

type CardProps = {
  htmlCode: string[];
  isFlipped: boolean;
  flipFunction: () => void;
};

export default function Card({
  card: { htmlCode, isFlipped, flipFunction },
}: {
  card: CardProps;
}): JSX.Element {
  return (
    <div
      className={`flip-card ${isFlipped ? "flipped" : ""}`}
      onClick={flipFunction}
    >
      <div className="flip-card-inner">
        <div className="flip-card-front">?</div>
        <div
          className="flip-card-back text-4xl"
          dangerouslySetInnerHTML={{ __html: htmlCode[0] }}
        />
      </div>
    </div>
  );
}
