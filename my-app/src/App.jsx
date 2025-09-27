import React, { useState,useEffect } from "react";

function App(){
  const [count, statecount]=useState(0)
  const [Name,setName]=useState("Alice")
  // useEffect(()=>{
  //   document.title=`you clicked ${count} times`
  // })
  // useEffect(()=>{
  //   const timer=setInterval(()=>{
  //     console.log("hi")
  //   },1000)
  //   return()=>clearInterval(timer)
  // },[])
  console.log("Rendering count:",count,"name=",Name)
  return (
     <div>
      <p>your clicked {count} time!</p>
      <button onClick={()=>statecount((prevCount)=>prevCount+1)}>click me!</button>
      <button onClick={()=>setName('Bob')}>change name</button>
    </div>
  )
}
export default App