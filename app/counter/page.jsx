"use client";
import React, { useCallback, useContext, useState } from "react";
import { UserDataContext } from "../context/UserDataContext";

const page = () => {
  const { userData } = useContext(UserDataContext);
  const [count, setCount] = useState(0);
  const [counterArr, setCounterArr] = useState([]);

  const handleDecrement = useCallback(() => {
    setCount((prev) => prev - 1);
  }, []);
  const handleIncreament = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);
  const reset = () => setCount(0);
  // const handleClickChild = () => {
  //   console.log("call from child");
  // };
  const addCounter = () => {
    setCounterArr((prev) => [...prev, 1]);
  };
  const handleCounterDelete = (index) => {
    const filtredCounter = counterArr.filter((_, idx) => idx !== index);
    setCounterArr(filtredCounter);
  };
  const incCounter = (index) => {
    setCounterArr((prev) => {
      const cloned = [...prev];
      cloned[index]++;
      return cloned;
    });
  };
  const decCounter = (index) => {
    setCounterArr((prev) => {
      const cloned = [...prev];
      cloned[index]--;
      return cloned;
    });
  };
  return (
    <div className="text-center">
      <h1>Counter Basic</h1>
      <p>{userData}</p>
      <button className="border p-1" onClick={addCounter}>
        Add Counter +
      </button>
      <ul className="mt-1">
        {counterArr.map((item, index) => {
          return (
            <li key={index}>
              <span>{item}</span>
              <button className="border p-1" onClick={() => incCounter(index)}>
                +
              </button>
              <button className="border p-1" onClick={() => decCounter(index)}>
                -
              </button>
              <button
                className="border p-1 text-red-500"
                onClick={() => handleCounterDelete(index)}
              >
                Delete
              </button>{" "}
            </li>
          );
        })}
      </ul>
      {/* <div>
        <button onClick={handleDecrement} className="border p-1">
          -
        </button>
        <h2>{count}</h2>
        <button onClick={handleIncreament} className="border p-1">
          +
        </button>
        <br />
        <button onClick={reset} className="border p-1">
          Reset
        </button>
      </div>
      <CounterChild  /> */}
    </div>
  );
};

export default page;
