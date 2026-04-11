import { useEffect, useState, type JSX } from "react";
import Card from "./Card";
import Loading from "./Loading";

export default function Cards({
  cardsNumber,
  cardsByCategory,
}: {
  cardsNumber: string;
  cardsByCategory: string;
}): JSX.Element {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState<any[]>([]);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  const handleFlip = (index: number) => {
    setIsFlipped((prev) => !prev);
  };

  useEffect(() => {
    const fetchCards = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://emojihub.yurace.pro/api/all/category/${cardsByCategory}`,
        );
        if (!res.ok) {
          throw new Error("Failed to fetch cards");
        }

        const data = await res.json();
        const shrinkedData = data.slice(0, Number(cardsNumber));
        const pairedData = [...shrinkedData, ...shrinkedData];
        const shuffledData = pairedData.sort(() => Math.random() - 0.5);

        setCards(shuffledData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCards();
  }, [cardsNumber, cardsByCategory]);

  if (loading) {
    return <Loading />;
  }

  const displayCards = cards.map(({ htmlCode }, index: number) => (
    <Card
      key={index}
      card={{
        htmlCode,
        isFlipped: false,
        flipFunction: () => handleFlip(index),
      }}
    />
  ));

  return (
    <div className="w-full h-screen bg-mauve-700 center-elements">
      <h1 className="uppercase font-heading text-3xl text-primary font-bold">
        memory
      </h1>
      <div className="flex flex-wrap max-w-80 gap-4 mt-8">{displayCards}</div>
    </div>
  );
}
