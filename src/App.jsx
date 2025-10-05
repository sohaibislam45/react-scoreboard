import { useState } from 'react'
import './App.css'

function App() {
  const [count,setCount]=useState(0);
  const handleSingle=()=>{
    let newSingle=count+1;
    setCount(newSingle);
  }
  const handleDouble=()=>{
    let newSingle=count+2;
    setCount(newSingle);
  }
  const handleTriple=()=>{
    let newSingle=count+3;
    setCount(newSingle);
  }
  const handleFour=()=>{
    let newSingle=count+4;
    setCount(newSingle);
  }
  const handleSix=()=>{
    let newSingle=count+6;
    setCount(newSingle);
  }

  return (
    <>
      <h1>ScoreBoard</h1>
      <h2>Score: {count}</h2>
      <button onClick={handleSingle}>Single</button>
      <button onClick={handleDouble}>Double</button>
      <button onClick={handleTriple}>Triple</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </>
  )
}

export default App
