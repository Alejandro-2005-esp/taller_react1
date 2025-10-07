import React, { useState } from "react";

function ProductCantidad() {
  const [quantity, setQuantity] = useState(1);

  const increase = () => setQuantity((q) => q + 1);
  const decrease = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  return (
    <div className="bg-white rounded-2xl shadow p-6 max-w-sm mx-auto text-center">
      <h2 className="text-xl font-semibold text-slate-800 mb-2">
         Tarjeta de Producto
      </h2>
      <p className="text-slate-500 mb-4">Chocolate artesanal premium</p>

      <div className="flex items-center justify-center gap-4">
        <button
          onClick={decrease}
          className="w-10 h-10 text-xl bg-slate-200 hover:bg-slate-300 rounded-full font-bold transition"
        >
          −
        </button>

        <span className="text-2xl font-semibold text-slate-800 w-10">
          {quantity}
        </span>

        <button
          onClick={increase}
          className="w-10 h-10 text-xl bg-slate-200 hover:bg-slate-300 rounded-full font-bold transition"
        >
          +
        </button>
      </div>

      <p className="mt-4 text-slate-600">
        <strong>Total:</strong> {quantity} unidad{quantity > 1 ? "es" : ""}
      </p>
    </div>
  );
}
export default ProductCantidad;