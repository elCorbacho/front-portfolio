import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TextField from '@mui/material/TextField'
import ResponsiveAppBar from './assets/components/appBar.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ResponsiveAppBar />
      
      <nav className="navbar">
        <div className="navbar-logo">
          <a href="/">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <ul className="navbar-links">
          <li><a href="#home">Inicio</a></li>
          <li><a href="#about">Sobre mí</a></li>
          <li><a href="#projects">Proyectos</a></li>
          <li><a href="#contact">Contacto</a></li>
        </ul>
      </nav>

      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
      </div>
      <h1>texto de prueba</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <h1>formulario de contacto</h1>
      <TextField id="outlined-basic" label="Outlined" variant="outlined" />
    </>
  )
}

export default App
