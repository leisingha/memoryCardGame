import { useState } from "react";
import Card from "./components/Card";
import Scoreboard from "./components/Scoreboard";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [clickedCards, setClickedCards] = useState([]);
  const [cards, setCards] = useState([]);

  const handleCardClick = (id) => {};

  const pokeIDs = [25,6,150,1,7,94,133,143,39,52,448,658];

  const responses = await Promise.all(
    pokeIDs.map(id => fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)).then(r => r.json())
  )

  const cards = responses.map(p => ({
  id: p.id,
  name: p.name,
  imageUrl: p.sprites.other["official-artwork"].front_default,
}));
  
  return (
    <>
      {cards.map((card) => (
        <Card key={card.id} card={card} onClick={handleCardClick} />
      ))}
      <Scoreboard score={score} bestScore={bestScore} />
    </>
  );
}

export default App;
