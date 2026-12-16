import { useState } from 'react'
import './App.css'
import Cards from './component/Cards'
import { useLocalStorage } from './component/hooks/useLocalStorageHooks'


function App() {
  
  const [sarlavha, setSarlavha] = useState("")
  const [amal, setAmal] = useState("")
  const [error, setError] = useState("")


  const [task, setTask] = useLocalStorage("task", [])

  const handleSubmit = (e) => {
    e.preventDefault()

    if(sarlavha.trim() === ""){
    setError("Sarvha yozish majburiy")
    return
  }

    const data = {
    title: sarlavha.trim(),
    description: amal.trim(),
    id: crypto.randomUUID(),
    completed: false
  }

    setTask(prev => [...prev, data])

    setAmal("")
    setSarlavha("") 
    setError("")
  }

console.log(task)

  return (
   <div className='mx-3'>
    <h2 className='font-bold text-center text-2xl'>To Do List</h2>
    
    <div>
      <form onSubmit={handleSubmit}  className='flex flex-col'>
        <label className='flex flex-col'>
          SARLAVHA:
          <input
          value={sarlavha}
          onChange={(e) => setSarlavha(e.target.value)} 
          className='w-full border border-gray-600 rounded-md' type="text" />
          {error && <p className='text-red-500 text-sm mt-1'>{error}</p>}
        </label>

        <label className='flex flex-col'>
          AMALLAR:
          <input
          value={amal}
          onChange={(e) => setAmal(e.target.value)} 
          className='w-full border border-gray-600 rounded-md' type="text" />
        </label>

        <button type='submit' className='border border-gray-300 mt-3 rounded-md w-40 ml-auto'>Qo'shish</button>
      </form>

      <Cards 
      task={task}
      setTask={setTask}
      />


    </div>
   </div>
  )
}

export default App
