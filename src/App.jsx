import { useEffect, useState } from "react";
import Card from "./components/Card";
import Scoreboard from "./components/Scoreboard";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [clickedCards, setClickedCards] = useState([]);
  const [cards, setCards] = useState([]);

  const shuffleCards = (list) => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const handleCardClick = (id) => {
    if (clickedCards.includes(id)) {
      setScore(0);
      setClickedCards([]);
    } else {
      const nextScore = score + 1;
      setScore(nextScore);
      setBestScore(Math.max(bestScore, nextScore));
      setClickedCards([...clickedCards, id]);
    }

    setCards((prev) => shuffleCards(prev));
  };

  const pokeIDs = [25, 6, 150, 1, 7, 94, 133, 143, 39, 52, 448, 658];

  useEffect(() => {
    async function loadCards() {
      const responses = await Promise.all(
        pokeIDs.map((id) =>
          fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((r) =>
            r.json(),
          ),
        ),
      );

      const loadedCards = responses.map((p) => ({
        id: p.id,
        name: p.name,
        imageUrl: p.sprites.other["official-artwork"].front_default,
      }));

      setCards(shuffleCards(loadedCards));
    }

    loadCards();
  }, []);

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
