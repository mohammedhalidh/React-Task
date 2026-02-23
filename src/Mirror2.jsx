import React from 'react'
import { useState } from 'react'

function Mirror() {
    const [name,setName] = useState("");
  return (
    <>

    <input type="text" onChange={(e)=>setName(e.target.value)}/><br />

    <h1>{name}</h1>
    <h2>{name.length}</h2>
    </>
  )
}

export default Mirror
