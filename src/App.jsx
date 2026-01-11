import React from 'react'
import Clock from './components/Clock'
import { useState } from 'react'

const App = () => {
  const [color, setcolor] = useState("red")
  return (
    <div>
      <h1>Digital clock in react js</h1>

      <select onChange={(e)=>(
        setcolor(e.target.value)
      )}>
        <option value="red">Red</option>
        <option value="green">Green</option>
        <option value="orange">Orange</option>
        <option value="blue">Blue</option>
      </select>
      <Clock color={color}/>
    </div>
  )
}

export default App