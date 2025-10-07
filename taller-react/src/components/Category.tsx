import React, { useState } from "react";

function Category() {
  const [category, setCategory] = useState("");

  const categories = ["Tecnología", "Ropa", "Hogar", "Deportes", "Libros"];

  return (
    <div className="bg-white rounded-2xl shadow p-6 max-w-sm mx-auto text-center">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Selecciona una categoría
      </h2>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full border border-slate-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-4"
      >
        <option value="">-- Elige una categoría --</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <p className="text-slate-600">
        <strong>Categoría seleccionada:</strong>{" "}
        {category ? category : "Ninguna"}
      </p>
    </div>
  );
}
export default Category;