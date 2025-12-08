import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Components/Button.jsx'
import Welcome from './Components/handler.jsx'
import Greet from './Components/handler1.jsx'
import FormExample from './FormHandler.jsx'
import ToggleMessage from './handler2.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Counter />
    <Welcome />
    <Greet />
    <FormExample />
    <ToggleMessage />
    
    </>
  )
}

export default App
