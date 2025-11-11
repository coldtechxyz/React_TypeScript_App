import './App.css'
import Person from './components/Person';
import { useState } from 'react';


function App() {
  const friends: string[] = ["Profsain", "Hussain", "Ali"];
  const [counter, setCounter] = useState<number>(0);


  return (
    <>
      <h1>Welcome to TypeScript App</h1>

      <h2>Counter: {counter}</h2>
      <button onClick={() => setCounter(counter + 1)}>Increment</button>
      <button onClick={() => setCounter(counter - 1)}>Decrement</button>


      {friends.map((friend) => {
        return <h2>{friend}</h2>  
      })}
      <Person name="John Doe" age={30} gender="Male" hobbies={["Coding", "Reading"]}/>
  
    </>
  )
}

export default App
