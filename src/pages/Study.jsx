import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import NavBar from "../components/NavBar";
import Flashcard from "../components/Flashcard";
import api from "../services/api";
import { doc, getDoc, getFirestore, setDoc } from "firebase/firestore";
import { auth, firestore } from "../firebase";

export default function Study(){
  const { deckId } = useParams();
  const [cards, setCards] = useState([]);
  const [idx, setIdx] = useState(0);
  const [loading,setLoading] = useState(true);
  const db = getFirestore();

  useEffect(() => {
    (async ()=> {
      try {
        const res = await api.get(`/decks/${deckId}/cards`);
        setCards(res.data);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    })();
  }, [deckId]);

  const markResult = async (correct) => {
    // Update user progress in Firestore
    const uid = auth.currentUser.uid;
    const progressRef = doc(db, "userDeckProgress", `${uid}_${deckId}`);
    const snap = await getDoc(progressRef);
    const prev = snap.exists() ? snap.data() : { learnedCount:0, correct:0, incorrect:0 };
    const updated = {
      learnedCount: (prev.learnedCount || 0) + 1,
      correct: (prev.correct || 0) + (correct ? 1 : 0),
      incorrect: (prev.incorrect || 0) + (correct ? 0 : 1),
      lastUpdated: new Date().toISOString()
    };
    await setDoc(progressRef, updated, { merge: true });
    setIdx(i => Math.min(i+1, cards.length-1));
  };

  if (loading) return <div className="container">Loading...</div>;
  if (!cards.length) return <div className="container card">No cards in this deck</div>;

  return (
    <>
      <NavBar />
      <div className="container" style={{paddingTop:24}}>
        <h2>Study: {cards[0]?.deckTitle || ''}</h2>
        <Flashcard card={cards[idx]} />
        <div style={{marginTop:12, display:'flex', gap:8, justifyContent:'center'}}>
          <button className="button" onClick={()=>markResult(true)}>I got it</button>
          <button className="button secondary" onClick={()=>markResult(false)}>Wrong</button>
        </div>
        <div style={{marginTop:8, textAlign:'center'}} className="small">{idx+1} / {cards.length}</div>
      </div>
    </>
  );
}
