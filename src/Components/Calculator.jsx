import { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "C") return setInput("");
    if (value === "=") {
      try {
        const result = eval(input);
        setInput(result.toString());
      } catch {
        setInput("Error");
      }
    } else {
      setInput((prev) => prev + value);
    }
  };

  const handleSciClick = (func) => {
    if (func === "π") return setInput((prev) => prev + Math.PI.toFixed(8));
    if (func === "e") return setInput((prev) => prev + Math.E.toFixed(8));
    if (func === "√") return setInput((prev) => `Math.sqrt(${prev})`);
    if (func === "^") return setInput((prev) => prev + "**");
    if (func === "log") return setInput((prev) => `Math.log10(${prev})`);
    if (["sin", "cos", "tan"].includes(func))
      return setInput((prev) => `Math.${func}(${prev})`);
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
    "C"
  ];

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-4 sm:p-6 shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto mt-10 sm:mt-20 transition-all duration-500 hover:scale-[1.01]">
      
      {/* Title */}
      <h2
        className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-center mb-4 sm:mb-6"
        style={{ fontFamily: "'Orbitron', sans-serif" }}
      >
        Izaan's Calculator
      </h2>

      {/* Display */}
      <div className="bg-black/80 text-green-300 text-lg sm:text-2xl rounded-xl p-3 sm:p-4 mb-5 text-right font-mono min-h-[60px] shadow-inner overflow-x-auto break-words">
        {input || "0"}
      </div>

      {/* Main Buttons */}
      <div className="grid grid-cols-4 gap-3 sm:gap-4">
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={() => handleClick(btn)}
            className={`py-3 sm:py-4 rounded-xl text-lg sm:text-xl font-semibold shadow-lg transition-all duration-200 ${
              btn === "="
                ? "col-span-1 bg-green-500 text-white hover:bg-green-600"
                : btn === "C"
                ? "col-span-4 bg-red-500 text-white hover:bg-red-600"
                : "bg-white/20 text-white hover:bg-white/30"
            }`}
          >
            {btn}
          </button>
        ))}
      </div>

      {/* Scientific Buttons */}
      <div className="grid grid-cols-4 gap-3 sm:gap-4 mt-5">
        {["sin", "cos", "tan", "log", "√", "π", "e", "^"].map((btn, index) => (
          <button
            key={index}
            onClick={() => handleSciClick(btn)}
            className="py-3 rounded-xl text-sm sm:text-md font-semibold bg-white/10 text-blue-300 hover:bg-white/20 transition-all shadow-md"
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
