import React from "react";
import { Link } from "react-router-dom";

export default function DeckCard({ deck, onAdd }) {
  return (
    <div className="card">
      <h3>{deck.title}</h3>
      <p className="small">{deck.description}</p>
      <p className="small">Cards: {deck.cardCount || 0}</p>
      <div style={{marginTop:8}}>
        <button className="button" onClick={() => onAdd && onAdd(deck)}>Add</button>
        <Link style={{marginLeft:8}} className="link" to={`/study/${deck._id}`}>Preview</Link>
      </div>
    </div>
  );
}
