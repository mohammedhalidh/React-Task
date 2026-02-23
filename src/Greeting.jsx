import React from 'react'
import { useState } from 'react'

function Greeting() {
    const [input,setInput] = useState("");
    const [name,setName] = useState("");
  return (
    <>

    <input type="text" onChange={(e)=>setInput(e.target.value)}/><br />
    <button onClick={()=>setName(input)}>Click</button>
    <h1>{name}</h1>
    </>
  )
}

export default Greeting
