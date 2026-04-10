import type { JSX } from "react";

export default function App(): JSX.Element {
  return (
    <main className="min-h-screen text-center text-white/90 bg-mauve-700 font-body center-elements">
      <h1 className="text-primary font-heading text-6xl uppercase">memory</h1>
      <p className="max-w-72 sm:max-w-lg text-lg">
        Customize the game by selecting an emoji category and a number of memory
        cards
      </p>
      <Categories />
      <button className="w-72 mt-5 rounded-sm sm:w-lg py-1 border-2 cursor-pointer border-primary">
        Start Game
      </button>
    </main>
  );
}

function Categories(): JSX.Element {
  return (
    <div className="w-72 sm:w-lg  center-elements items-start gap-2">
      <p className="text-xl font-bold">Category:</p>
      <select className="select-section" name="category" id="category">
        <option className="option-element" value="">
          Animals
        </option>
        <option className="option-element" value="">
          Food
        </option>
        <option className="option-element" value="">
          Faces
        </option>
      </select>
      <p className="text-xl font-bold">Number of Cards:</p>
      <select className="select-section" name="cards" id="cards">
        <option className="option-element" value="">
          4
        </option>
        <option className="option-element" value="">
          6
        </option>
        <option className="option-element" value="">
          8
        </option>
      </select>
    </div>
  );
}
