import React, { useRef, useState } from "react";

const RefDemo = () => {
  const inputVal = useRef(0);
  const handleRef = () => {
    console.log(inputVal.current.value);
  };
  return (
    <div>
      {/* <h1>{inputVal}</h1> */}
      <input type="text" ref={inputVal} />

      <button onClick={handleRef}>start</button>
    </div>
  );
};

export default RefDemo;
