import React, { useEffect, useRef, useState } from "react";

function App(){
  const [count,statecount]=useState(0)
  const countcall=useRef(0)
  useEffect(()=>{
    console.log("Effect run!")
    countcall.current+=1
    console.log(countcall)
  },[count])
  const inputRef=useRef(null)
  const focus=()=>{
    inputRef.current.focus();
  }
  return(
    <div>
      <input ref={inputRef} type="text" placeholder="type here...." />
      <button onClick={focus}>hi</button>
      <p>{count}</p>
      <button onClick={()=>statecount(count+1)}>click</button>
    </div>
  )
}
export default App