import React from "react";

interface SaludoProp {
  username: string;
}

function Saludo({ username }: SaludoProp) {
  return (
    <div className="bg-white rounded-2xl shadow p-4 text-center">
      <h2 className="text-xl font-semibold text-slate-800">¡Hola, {username}!</h2>
      <p className="text-slate-500 mt-2">Bienvenido/a a mi app</p>
    </div>
  );
}
export default Saludo;