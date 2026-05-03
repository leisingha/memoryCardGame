function Card({ card, onClick }) {
  return (
    <button className="card" onClick={() => onClick(card.id)}>
      <img src={card.imageUrl} alt={card.name} />
      <div>{card.name}</div>
    </button>
  );
}

export default Card;
