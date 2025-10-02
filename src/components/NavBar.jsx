import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

export default function NavBar({ isAdmin=false }){
  const nav = useNavigate();
  const handleLogout = async () => {
    await signOut(auth);
    nav("/auth");
  };
  return (
    <div className="nav">
      <div className="container header">
        <div>
          <Link className="link" to="/home"><strong>Nihongo Sensei</strong></Link>
        </div>
        <div>
          {!isAdmin && <Link className="link" to="/home">Home</Link>}
          <Link className="link" to="/my-decks">My Decks</Link>
          {isAdmin && <Link className="link" to="/admin">Manage Decks</Link>}
          <button className="button secondary" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </div>
  )
}
