import React, { useState } from "react";

function Like() {
  const [likes, setLikes] = useState(0);

  return (
    <div className="bg-white rounded-2xl shadow p-4 text-center">
      <h3 className="text-lg font-medium text-slate-800 mb-2">Publicación</h3>
      <button
        onClick={() => setLikes(likes + 1)}
        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition">
         Like
      </button>
      <p className="mt-2 text-slate-600">Likes: {likes}</p>
    </div>
  );
}
export default Like;