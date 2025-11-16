import { useState } from 'react'
import './App.css'

function Hello(props){
  return <h1>Hello {props.name}</h1>
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Hello name="Tom"/>
      </div>
      {/* <h1>Vite + React</h1> */}
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <div>
        <button onClick={() => setCount(0)}>清零</button>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
