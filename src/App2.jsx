import "./App.css";
import { useState } from "react";
const App2 = () => {
  // const [counter, setcounter] = useState(10);

  const [counter, setcounter] = useState({
    count1: 20,
    count2: 100,
  });
  const increseHandler = (value) => {
    setcounter({
      ...counter,
      count1: counter.count1 + value,
      count2: counter.count2 + value,
    });
  };
  const decreseHandler = (value) => {
    // setcounter(counter - value);
    setcounter({
      ...counter,
      count1: counter.count1 - value,
      count2: counter.count2 - value,
    });
  };
  return (
    <div className="App">
      <h2>the value of Counter1 is {counter.count1}</h2>
      <h2>the value of Counter2 is {counter.count2}</h2>

      <button onClick={() => increseHandler(1)}>Increse by 1</button>
      <button onClick={() => increseHandler(5)}>Increse by 5</button>

      <button onClick={() => decreseHandler(1)}>decrese by 1</button>
      <button onClick={() => decreseHandler(2)}>Decrease by 2</button>
    </div>
  );
};

export default App2;
