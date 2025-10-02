import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Home from "./pages/Home";
import MyDecks from "./pages/MyDecks";
import Study from "./pages/Study";
import DeckCreate from "./pages/DeckCreate";
import CardCreate from "./pages/CardCreate";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard/></ProtectedRoute>} />
      <Route path="/home" element={<ProtectedRoute><Home/></ProtectedRoute>} />
      <Route path="/my-decks" element={<ProtectedRoute><MyDecks/></ProtectedRoute>} />
      <Route path="/study/:deckId" element={<ProtectedRoute><Study/></ProtectedRoute>} />
      <Route path="/admin/create-deck" element={<ProtectedRoute adminOnly><DeckCreate/></ProtectedRoute>} />
      <Route path="/admin/create-card/:deckId?" element={<ProtectedRoute adminOnly><CardCreate/></ProtectedRoute>} />
    </Routes>
  )
}
