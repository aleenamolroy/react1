import React, { useState } from "react";
function App(){
  const [name,setname]=useState("")
  const handleChange=(e)=>{
    setname(e.target.value)
  }
  const handleSubmit=(e)=>{
    e.preventDefault();
    alert("Form subitted "+name)
  }
  return(
    <form onSubmit={handleSubmit}>
      <input type="text" value={name} onChange={handleChange} />
      <button type="submit">Submit</button>
    </form>
  )
}
export default App  