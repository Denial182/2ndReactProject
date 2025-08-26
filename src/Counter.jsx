import React, { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState("");

  const handleInput = (e) => setInputValue(e.target.value);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  const setCustomCount = (e) => {
    if (e.key === "Enter" && !isNaN(inputValue)) {
      setCount(Number(inputValue));
      setInputValue("");
    }
  };

  return (
    <div className="counter-container">
      <h1 className="counter-title">Counter</h1>

      <input
        type="number"
        placeholder="Type in a count value..."
        value={inputValue}
        onChange={handleInput}
        onKeyDown={setCustomCount}
        className="input-box"
      />

      <h2 className="count-text">
        Count: <span className={count >= 0 ? "positive" : "negative"}>{count}</span>
      </h2>

      <div className="btn-group">
        <button onClick={decrement} className="btn decrement">Decrement</button>
        <button onClick={increment} className="btn increment">Increment</button>
      </div>
      <button onClick={reset} className="btn reset">Reset</button>
    </div>
  );
}

export default Counter;