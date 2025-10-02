import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function AdminDashboard(){
  const [decks, setDecks] = useState([]);

  useEffect(() => {
    (async ()=> {
      try {
        const res = await api.get("/decks");
        setDecks(res.data);
      } catch (e) { console.error(e) }
    })();
  }, []);

  return (
    <>
      <NavBar isAdmin />
      <div className="container" style={{paddingTop:20}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h2>Manage Decks</h2>
          <div>
            <Link to="/admin/create-deck"><button className="button">Create Deck</button></Link>
            <Link to="/admin/create-card" style={{marginLeft:8}}><button className="button secondary">Add Card</button></Link>
          </div>
        </div>

        <div style={{marginTop:16}} className="grid-decks">
          {decks.map(d => (
            <div key={d._id} className="card">
              <div style={{fontWeight:700}}>{d.title}</div>
              <div className="small">{d.description}</div>
              <div style={{marginTop:8}}><small>Cards: {d.cardCount}</small></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
