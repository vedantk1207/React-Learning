import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15)
  //let counter = 15
  const addValue = () => {
    console.log("Clicked", counter);
    // counter = counter + 1;
    setCounter(counter+1)
    }
  }
  
  const removeValue=()=>{
    setCounter(counter-1)
    console.log("Clicked", counter);
  }
  return (
    <>
    <h1>Chai aur react</h1>
    <h2>Counter value: {counter}</h2>

    <button
    onClick={addValue}>Add value</button>
    <br/>
    <button
    onClick={removeValue}>Remove Value</button>
    </>
  )


export default App
