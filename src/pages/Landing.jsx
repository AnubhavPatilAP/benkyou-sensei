import React from "react";
import { Link } from "react-router-dom";

export default function Landing(){
  return (
    <div className="container" style={{textAlign:'center', paddingTop:64}}>
      <h1 style={{fontSize:36}}>Nihongo Sensei</h1>
      <p className="small">Learn Japanese with flip-cards and paced learning.</p>
      <div style={{marginTop:24}}>
        <Link to="/auth"><button className="button">Start Learning</button></Link>
      </div>
    </div>
  );
}
