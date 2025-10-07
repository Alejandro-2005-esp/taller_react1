import React, { useState } from "react";

function PostComments() {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim() === "") return; // evita comentarios vacíos
    setComments([...comments, comment]);
    setComment("");
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6 max-w-md mx-auto">
      <h2 className="text-xl font-semibold text-slate-800 mb-2">
        Publicación
      </h2>
      <p className="text-slate-600 mb-4">
        na mal, aunque no es de mi gusto
      </p>

      <form onSubmit={handleAddComment} className="flex gap-2 mb-4">
        <input
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Escribe un comentario..."
          className="flex-1 border border-slate-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition"
        >
          Comentar
        </button>
      </form>

      <div>
        <h3 className="font-medium text-slate-700 mb-2">
          Comentarios ({comments.length})
        </h3>

        {comments.length === 0 ? (
          <p className="text-slate-500">Aún no hay comentarios.</p>
        ) : (
          <ul className="space-y-2">
            {comments.map((c, index) => (
              <li
                key={index}
                className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-700"
              >
                {c}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
export default PostComments;