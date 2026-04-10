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
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCards = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://emojihub.yurace.pro/api/random");
        if (!res.ok) {
          throw new Error("Failed to fetch cards");
        }
        const data = await res.json();
        setCards(data);
        console.log(data);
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

  return (
    <div className="w-full center-elements">
      <h1 className="uppercase font-heading font-bold">memory</h1>
      <Card />
    </div>
  );
}
