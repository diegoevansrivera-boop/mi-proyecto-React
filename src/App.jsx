import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Hola</h1>
      <p>Mi proyecto con React</p>

      <img
        src="https://i.makeagif.com/media/1-06-2019/OgCZzG.gif"
        alt="Pocoyo"
        />

    </div>
    
  );
}

export default App;
