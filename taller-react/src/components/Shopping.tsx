import React, { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
};

function Shopping() {
  const products: Product[] = [
    { id: 1, name: "Chocolate", price: 2.5 },
    { id: 2, name: "Galletas", price: 3.0 },
    { id: 3, name: "Refresco", price: 1.8 },
  ];

  const [cart, setCart] = useState<{ [key: number]: number }>({}); // id del producto → cantidad

  const addToCart = (id: number) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[id] > 1) newCart[id]--;
      else delete newCart[id];
      return newCart;
    });
  };

  const getTotal = () =>
    Object.entries(cart).reduce((acc, [id, qty]) => {
      const product = products.find((p) => p.id === Number(id));
      return product ? acc + product.price * qty : acc;
    }, 0);

  return (
    <div className="bg-white rounded-2xl shadow p-6 max-w-md mx-auto">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
         Carrito de Compras
      </h2>

      <div className="space-y-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex items-center justify-between border-b pb-2"
          >
            <div>
              <p className="font-medium text-slate-800">{product.name}</p>
              <p className="text-slate-500 text-sm">${product.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => removeFromCart(product.id)}
                className="px-2 py-1 bg-slate-200 rounded hover:bg-slate-300"
              >
                −
              </button>
              <span className="w-6 text-center">
                {cart[product.id] || 0}
              </span>
              <button
                onClick={() => addToCart(product.id)}
                className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t pt-4 text-right">
        <p className="text-lg font-semibold text-slate-800">
          Total: ${getTotal().toFixed(2)}
        </p>
      </div>
    </div>
  );
}
export default Shopping;