import React from "react";

export default function ConfirmDialog({ message, onCancel, onConfirm }) {
  return (
    <div className="dialog-overlay">
      <div className="dialog-box">
        <p>{message}</p>
        <button onClick={onCancel}>CANCEL</button>
        <button onClick={onConfirm}>CONFIRM</button>
      </div>
    </div>
  );
}
