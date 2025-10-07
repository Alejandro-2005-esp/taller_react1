import React, { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="bg-white rounded-2xl shadow p-6 max-w-sm mx-auto">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Formulario de Registro
      </h2>

      <form className="flex flex-col gap-3">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Nombre:
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            className="w-full border border-slate-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Correo electrónico:
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tucorreo@ejemplo.com"
            className="w-full border border-slate-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      </form>

      <div className="mt-6 bg-slate-50 p-3 rounded-lg">
        <h3 className="font-medium text-slate-800 mb-2">Vista previa:</h3>
        <p>
          <strong>Nombre:</strong> {name || "—"}
        </p>
        <p>
          <strong>Correo:</strong> {email || "—"}
        </p>
      </div>
    </div>
  );
}
export default Form;