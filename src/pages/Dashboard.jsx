import React, { useEffect } from "react";
import { onAuthStateChanged, getIdTokenResult } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Dashboard(){
  const nav = useNavigate();
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) return nav("/auth");
      const token = await getIdTokenResult(u, true);
      if (token.claims?.admin) nav("/admin");
      else nav("/home");
    });
    return () => unsub();
  }, [nav]);
  return null;
}
