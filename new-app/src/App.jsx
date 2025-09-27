import React, { useEffect, useState } from "react";

function App(){
  const [count,statecount]=useState(0)
  useEffect(()=>{
    console.log("Effect run!")
  },[count])
  return(
    <div>
      <p>{count}</p>
      <button onClick={()=>statecount(count+1)}>click</button>
    </div>
  )
}
export default App