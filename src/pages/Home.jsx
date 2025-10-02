import React, { useEffect, useState } from "react";
import api from "../services/api";
import NavBar from "../components/NavBar";
import DeckCard from "../components/DeckCard";

export default function Home(){
  const [decks,setDecks] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(() => {
    (async ()=> {
      try {
        const res = await api.get("/decks");
        setDecks(res.data);
      } catch (e) {
        console.error(e);
      } finally { setLoading(false); }
    })();
  }, []);

  const handleAdd = async (deck) => {
    // Add to user's MyDecks stored in Firestore client-side (or call backend)
    // Here we simply show an alert as placeholder
    alert("Deck added to My Decks: " + deck.title + "\n(You should implement Firestore write here.)");
  };

  return (
    <>
      <NavBar/>
      <div className="container" style={{paddingTop:20}}>
        <h2>All Decks</h2>
        {loading ? <div>Loading...</div> : (
          <div className="grid-decks">
            {decks.map(d => <DeckCard key={d._id} deck={d} onAdd={handleAdd} />)}
          </div>
        )}
      </div>
    </>
  );
}
