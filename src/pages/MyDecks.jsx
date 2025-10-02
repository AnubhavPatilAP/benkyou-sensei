import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import ProgressBar from "../components/ProgressBar";
import api from "../services/api";
import { collection, doc, getDocs, getFirestore, query, where, setDoc } from "firebase/firestore";
import { auth, firestore } from "../firebase";

export default function MyDecks(){
  const [myDecks, setMyDecks] = useState([]);
  const db = getFirestore();

  // NOTE: This example uses Firestore for user progress storage.
  useEffect(() => {
    const load = async () => {
      const uid = auth.currentUser?.uid;
      if (!uid) return;
      // for simplicity, assume you've stored refs in 'userDecks' collection
      const q = query(collection(db, "userDecks"), where("uid","==",uid));
      const snaps = await getDocs(q);
      const arr = snaps.docs.map(d => d.data());
      setMyDecks(arr);
    };
    load();
  }, []);

  const handleSpeedChange = async (deckId, newSpeed) => {
    const uid = auth.currentUser.uid;
    await setDoc(doc(firestore, "userDeckProgress", `${uid}_${deckId}`), { learningSpeed: newSpeed }, { merge: true });
    alert("Speed updated");
  };

  return (
    <>
      <NavBar />
      <div className="container" style={{paddingTop:20}}>
        <h2>My Decks</h2>
        <div style={{display:'grid', gap:12}}>
          {myDecks.length === 0 && <div className="card">No decks yet. Add from Home.</div>}
          {myDecks.map(d => (
            <div key={d.deckId} className="card" style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
              <div>
                <div style={{fontWeight:700}}>{d.title}</div>
                <div className="small">{d.description}</div>
                <div style={{width:220, marginTop:10}}><ProgressBar percent={Math.round(((d.learnedCount||0)/(d.totalCards||1))*100)} /></div>
              </div>
              <div>
                <label className="small">Speed</label>
                <select className="input" value={d.learningSpeed || 'medium'} onChange={e=>handleSpeedChange(d.deckId, e.target.value)} style={{width:140}}>
                  <option value="slow">Slow (1/day)</option>
                  <option value="medium">Medium (2/day)</option>
                  <option value="fast">Fast (4/day)</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
