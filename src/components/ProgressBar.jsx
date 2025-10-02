import React from "react";

export default function ProgressBar({ percent=0 }) {
  return (
    <div className="progress-bar">
      <div className="progress-fill" style={{ width: `${percent}%` }} />
    </div>
  );
}
