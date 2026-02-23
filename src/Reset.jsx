import React from 'react'
import { useState } from 'react'

function Reset() {
    const [count,setCount] = useState(0)
    
    const Increment = () => setCount(count + 1)
    const Decrement = () => setCount(count - 1)
    const Reset = () => setCount(0)
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={Increment}>+</button>
      <button onClick={Decrement}>-</button>
      <button onDoubleClick={Reset}>Reset</button>
    </div>
  )
}

export default Reset
