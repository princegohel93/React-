import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  let [count, setCount] = useState(10)

  const addValue = () => {
    setCount(count + 1)
    if (count >= 20){
      setCount(20)
    }
  }

  const removeValue = () => {
    setCount(count - 1)
    if (count <= 0) {
      setCount(0)
    }
  }

  return (
    <>
      <h1> Vite + React</h1>
      <h2> counter value: {count}</h2>

      <button onClick={addValue}> Add 1</button>
      <br /> 
      <button onClick={removeValue}> Subtract 1</button>
    </>
  )
}

export default App
