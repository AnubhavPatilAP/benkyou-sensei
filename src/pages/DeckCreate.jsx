import React, { useState } from "react";
import NavBar from "../components/NavBar";
import api from "../services/api";

export default function DeckCreate(){
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [loading,setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/decks", { title, description });
      alert("Deck created");
    } catch (e) {
      alert("Error creating deck");
      console.error(e);
    } finally { setLoading(false); }
  };

  return (
    <>
      <NavBar isAdmin />
      <div className="container" style={{paddingTop:24}}>
        <h2>Create Deck</h2>
        <div className="card" style={{maxWidth:640}}>
          <form onSubmit={submit}>
            <div className="form-row">
              <label className="small">Title</label>
              <input className="input" value={title} onChange={e=>setTitle(e.target.value)} required />
            </div>
            <div className="form-row">
              <label className="small">Description</label>
              <textarea className="input" value={description} onChange={e=>setDescription(e.target.value)} rows={4} />
            </div>
            <button className="button" type="submit" disabled={loading}>{loading ? "Creating..." : "Create Deck"}</button>
          </form>
        </div>
      </div>
    </>
  );
}
