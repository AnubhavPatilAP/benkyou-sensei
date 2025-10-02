import React, { useState } from "react";

export default function Flashcard({ card }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flashcard-wrap">
      <div className={`flashcard ${flipped ? 'rotateY180' : ''}`}>
        <div className="card-face card-front">
          <div style={{textAlign:'center'}}>
            <div style={{fontSize:28, fontWeight:700}}>{card.front}</div>
            <div className="small">{card.reading}</div>
            {card.imageUrl && <img className="media" src={card.imageUrl} alt="card" />}
            {card.audioUrl && <audio controls src={card.audioUrl} className="media" />}
          </div>
        </div>
        <div className="card-face card-back">
          <div style={{textAlign:'center'}}>
            <div style={{fontSize:18}}>{card.back}</div>
            {card.example && <div className="small" style={{marginTop:8}}>{card.example}</div>}
            {card.imageUrl && <img className="media" src={card.imageUrl} alt="card" />}
            {card.audioUrl && <audio controls src={card.audioUrl} className="media" />}
          </div>
        </div>
      </div>
      <div style={{marginTop:12, textAlign:'center'}}>
        <button className="button" onClick={() => setFlipped(f=>!f)}>Flip</button>
      </div>
    </div>
  )
}
