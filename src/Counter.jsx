import React from 'react'
import { useState } from 'react'

function Counter() {
    const [count,setCount] = useState(0)
    
    const Increment = () => setCount(count + 1)
    const Decrement = () => setCount(count - 1)
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={Increment}>+</button>
      <button onClick={Decrement}>-</button>
    </div>
  )
}

export default Counter
