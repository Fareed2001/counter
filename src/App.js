import { useState } from "react";

export default function App() {
  return (
    <div>
      <Form />
    </div>
  );
}

function Form() {
  const [showCounter, setShowCounter] = useState(false);
  const [initial, setInitial] = useState(0);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);

  function handleSubmit(e) {
    e.preventDefault();
    setShowCounter(true);
  }

  return (
    <div>
      <div
        className="container"
        style={{ display: showCounter ? "none" : "block" }}
      >
        <h2>Dynamic Counter</h2>

        <form className="input-form" onSubmit={handleSubmit}>
          <div className="input-fields">
            <p>Initial Counter Value</p>
            <input
              type="number"
              value={initial}
              onChange={(e) => setInitial(Number(e.target.value))}
            />
          </div>

          <div className="input-fields">
            <label htmlFor="minimum-value">Minimum Value :</label>
            <input
              type="number"
              value={min}
              onChange={(e) => setMin(Number(e.target.value))}
            />
          </div>

          <div className="input-fields">
            <label htmlFor="maximum-value">Maximum Value :</label>
            <input
              type="number"
              value={max}
              onChange={(e) => setMax(Number(e.target.value))}
            />
          </div>

          <button type="submit">Submit Details</button>
        </form>
      </div>

      {/* COUNTER BLOCK — shown only when form is submitted */}
      {showCounter && (
        <Counter initial={initial} minValue={min} maxValue={max} />
      )}
    </div>
  );
}

//

function Counter({ initial, minValue, maxValue }) {
  const [count, setCount] = useState(initial);

  function decrease() {
    if (count > minValue) {
      setCount(count - 1);
    } else if (count === minValue) {
    }
  }

  function increase() {
    if (count < maxValue) setCount(count + 1);
  }

  return (
    <div>
      <div className="main">
        <button
          className={count === minValue ? "disabled-btn" : "operator-btn"}
          onClick={decrease}
          disabled={count === minValue}
        >
          -
        </button>

        <div className="counter">{count}</div>

        <button
          className={count === maxValue ? "disabled-btn" : "operator-btn"}
          onClick={increase}
          disabled={count === maxValue}
        >
          +
        </button>
      </div>
      <div className="msg">
        <span>{count === minValue && " Minimum Limit Reached "}</span>
        <span>{count === maxValue && " Maximum Limit Reached "}</span>
      </div>
    </div>
  );
}
