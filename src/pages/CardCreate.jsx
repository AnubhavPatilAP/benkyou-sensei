import React, { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import api from "../services/api";

export default function CardCreate(){
  const [decks,setDecks] = useState([]);
  const [deckId,setDeckId] = useState("");
  const [front,setFront] = useState("");
  const [reading,setReading] = useState("");
  const [back,setBack] = useState("");
  const [example,setExample] = useState("");
  const [image, setImage] = useState(null);
  const [audio, setAudio] = useState(null);

  useEffect(() => {
    (async ()=> {
      const res = await api.get("/decks");
      setDecks(res.data);
      if (res.data[0]) setDeckId(res.data[0]._id);
    })();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("deckId", deckId);
    form.append("front", front);
    form.append("reading", reading);
    form.append("back", back);
    form.append("example", example);
    if (image) form.append("image", image);
    if (audio) form.append("audio", audio);

    try {
      await api.post("/decks/card", form, { headers: { "Content-Type": "multipart/form-data" } });
      alert("Card added");
      setFront(""); setReading(""); setBack(""); setExample(""); setImage(null); setAudio(null);
    } catch (e) {
      console.error(e);
      alert("Error adding card");
    }
  };

  return (
    <>
      <NavBar isAdmin />
      <div className="container" style={{paddingTop:24, maxWidth:720}}>
        <h2>Add Card</h2>
        <div className="card">
          <form onSubmit={submit}>
            <div className="form-row">
              <label className="small">Deck</label>
              <select className="input" value={deckId} onChange={e=>setDeckId(e.target.value)}>
                {decks.map(d => <option key={d._id} value={d._id}>{d.title}</option>)}
              </select>
            </div>
            <div className="form-row">
              <label className="small">Front</label>
              <input className="input" value={front} onChange={e=>setFront(e.target.value)} required />
            </div>
            <div className="form-row">
              <label className="small">Reading</label>
              <input className="input" value={reading} onChange={e=>setReading(e.target.value)} />
            </div>
            <div className="form-row">
              <label className="small">Back</label>
              <textarea className="input" value={back} onChange={e=>setBack(e.target.value)} />
            </div>
            <div className="form-row">
              <label className="small">Example (optional)</label>
              <textarea className="input" value={example} onChange={e=>setExample(e.target.value)} />
            </div>
            <div className="form-row">
              <label className="small">Image (optional)</label>
              <input type="file" accept="image/*" onChange={e=>setImage(e.target.files[0])} />
            </div>
            <div className="form-row">
              <label className="small">Audio (optional)</label>
              <input type="file" accept="audio/*" onChange={e=>setAudio(e.target.files[0])} />
            </div>
            <div style={{display:'flex', gap:8}}>
              <button className="button" type="submit">Add Card</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
