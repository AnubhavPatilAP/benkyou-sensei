import React, { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [isSignup, setIsSignup] = useState(false);
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState(null);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth,email,password);
      } else {
        await signInWithEmailAndPassword(auth,email,password);
      }
      nav("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container" style={{maxWidth:480, marginTop:40}}>
      <div className="card">
        <h2>{isSignup ? "Create account" : "Login"}</h2>
        {error && <div className="small" style={{color:'red'}}>{error}</div>}
        <form onSubmit={submit}>
          <div className="form-row">
            <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div className="form-row">
            <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          </div>
          <div style={{display:'flex', gap:8}}>
            <button className="button" type="submit">{isSignup ? "Sign up" : "Log in"}</button>
            <button type="button" className="button secondary" onClick={()=>setIsSignup(s=>!s)}>
              {isSignup ? "Have account?" : "Create account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
