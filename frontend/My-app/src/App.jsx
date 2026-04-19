import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useEffect } from 'react'
import axios from 'axios'
function App() {
  const [jokes, setJokes] = useState([])



useEffect(()=>{
 axios.get('/api/jokes').then((response)=>{
   setJokes(response.data)
 })
})
  return (
    <>
      <h1>sujal</h1>
      <h1>{jokes.length}</h1>
      {
        jokes.map((joke, index)=>(
          <div key={joke.id} >
            <h2>{joke.title}</h2>
            <p>{joke.content}</p>
          </div>
        ))
      }

    </>
  )
}

export default App
