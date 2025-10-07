import React, { useState } from "react";

function Commentario() {
  const [comment, setComment] = useState("");

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h3 className="text-lg font-medium text-slate-800 mb-2">Deja tu comentario</h3>
      <input
        type="text"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Escribe algo..."
        className="w-full border border-slate-300 rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <p className="text-slate-600">
        <strong>Vista previa:</strong> {comment || "Nada por ahora..."}
      </p>
    </div>
  );
}
export default Commentario;