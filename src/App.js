import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  {
    document.body.style.backgroundColor = "#121212";
  }
  return (
    <div>
      <Counter count={count} setCount={setCount} />
    </div>
  );
}

function Counter({ count, setCount }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-evenly",
        alignItems: "center",
      }}
    >
      <button
        style={{
          fontSize: "40px",
          marginLeft: "30rem",
          cursor: "pointer",
          backgroundColor: "#000000",
          border: "5px solid #227C70",
        }}
        onClick={() => setCount((c) => c - 1)}
      >
        ➖
      </button>
      <div
        style={{
          color: "#52E9E0",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100px",
          width: "110px",
          borderRadius: "50%",
          backgroundColor: "#2C2C2C",
          marginLeft: "5rem",
          marginRight: "5rem",
          marginTop: "12rem",
          marginBottom: "12rem",
          padding: "5rem",
          fontSize: "20px",
          fontWeight: "bolder",
        }}
      >
        Counter: {count}
      </div>
      <button
        style={{
          fontSize: "40px",
          marginRight: "30rem",
          cursor: "pointer",
          backgroundColor: "#000000",
          border: "5px solid #00FFF5",
        }}
        onClick={() => setCount((c) => c + 1)}
      >
        ➕
      </button>
    </div>
  );
}
