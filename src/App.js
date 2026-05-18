import { useState } from "react";
import "./App.css";

function App() {
  const [number, setnumber] = useState(0);
  const [first, setfirst] = useState(0);

  console.log(first);

  const handleInput = (e) => {
    setnumber(e.target.value);
  };

  const handleClick = () => {
    for (let i = 0; i <= 100; i++) {
      setTimeout(
        () => {
          setfirst(i);
        },
        i * (number * 10),
      );
    }
  };

  return (
    <div className="App">
      <h1 className="Header">Progress Bar</h1>
      <div className="container">
        <div className="controls">
          <input
            disabled={first !== 0 && first !== 100}
            onChange={handleInput}
            className="input-number"
            type="number"
            min={1}
            value={number}
            style={{
              background: first !== 0 && first !== 100 ? "#ccc" : "#1a1a1a",
            }}
          ></input>
          <input
            disabled={first !== 0 && first !== 100}
            onClick={handleClick}
            className="button"
            type="submit"
            value="Start"
            style={{
              cursor: first !== 0 && first !== 100 ? "not-allowed" : "pointer",
              background: first !== 0 && first !== 100 ? "#ccc" : "#007bff",
            }}
          ></input>
        </div>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${first}%` }}></div>
          <span className="progress-text">{first}%</span>
        </div>
      </div>
    </div>
  );
}

export default App;
