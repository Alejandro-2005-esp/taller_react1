import React, { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  const formattedTime = time.toLocaleTimeString();
  return (
    <div className="bg-white rounded-2xl shadow p-6 text-center">
      <h2 className="text-xl font-semibold text-slate-800 mb-2">
         Reloj Digital
      </h2>
      <p className="text-3xl font-mono text-blue-600">{formattedTime}</p>
    </div>
  );
}
export default Clock;