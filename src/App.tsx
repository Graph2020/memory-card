import { useState, type JSX } from "react";
import Cards from "./components/Cards";
import type { categoryProps } from "./types";

export default function App(): JSX.Element {
  const [startGame, setStartGame] = useState<boolean>(false);
  const [category, setCategory] = useState<string>("food-and-drink");
  const [numberOfCards, setNumberOfCards] = useState<string>("5");

  console.log(category, numberOfCards);

  const handleStartGame = (): void => setStartGame(true);

  return !startGame ? (
    <main className="min-h-screen text-center text-white/90 bg-mauve-700 font-body center-elements">
      <h1 className="text-primary font-heading text-6xl uppercase">memory</h1>
      <p className="max-w-72 sm:max-w-lg text-lg">
        Customize the game by selecting an emoji category and a number of memory
        cards
      </p>

      <Categories
        category={category}
        setCategory={setCategory}
        numberOfCards={numberOfCards}
        setNumberOfCards={setNumberOfCards}
      />

      <button
        className="w-72 mt-5 rounded-sm sm:w-lg py-1 border-2 cursor-pointer border-primary"
        onClick={handleStartGame}
      >
        Start Game
      </button>
    </main>
  ) : (
    <Cards cardsNumber={numberOfCards} cardsByCategory={category} />
  );
}

function Categories({
  category,
  setCategory,
  numberOfCards,
  setNumberOfCards,
}: categoryProps): JSX.Element {
  return (
    <div className="w-72 sm:w-lg  center-elements items-start gap-2">
      <p className="text-xl font-bold">Category:</p>
      <select
        className="select-section"
        name="category"
        id="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option className="option-element" value="food-and-drink">
          food and drink
        </option>
        <option className="option-element" value="travel-and-places">
          travel and places
        </option>
        <option className="option-element" value="animals-and-nature">
          animals and nature
        </option>
      </select>

      <p className="text-xl font-bold">Number of Cards:</p>
      <select
        className="select-section"
        name="cards"
        id="cards"
        value={numberOfCards}
        onChange={(e) => setNumberOfCards(e.target.value)}
      >
        <option className="option-element" value="5">
          5
        </option>
        <option className="option-element" value="10">
          10
        </option>
        <option className="option-element" value="15">
          15
        </option>
      </select>
    </div>
  );
}
