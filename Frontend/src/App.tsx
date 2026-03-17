import { useEffect, useState } from 'react'
import './index.css'
import axios from 'axios'

interface Joke{
  id:number,
  title:string,
  content:string
}
function App() {
  const [Jokes, setJokes] = useState<Joke[]>([])
  useEffect(()=>{
    axios.get('/api/jokes')
    .then((response)=>(setJokes(response.data)))
    .catch(()=>(console.log('i am throwing a fit')))
  },[])  

  return (
   <>
   <h1>Testing</h1>
     <h2>Jokes</h2>
     {
      Jokes.map((joke)=>(
        <div key={joke.id}>
          <h1>{joke.title}</h1>
          <p>{joke.content}</p>
        </div>
      ))
     }
   </>
  )
}

export default App
