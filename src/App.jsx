import { useState } from 'react'
import './App.css'
import Card from './component/Card'

function App() {
  
  const [sarlavha, setSarlavha] = useState("")
  const [amal, setAmal] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    setAmal("")
    setSarlavha("")
  }

  return (
   <div className='mx-3'>
    <h2 className='font-bold text-center text-2xl'>To Do List</h2>
    
    <div>
      <form className='flex flex-col'>
        <label className='flex flex-col'>
          SARLAVHA:
          <input
          value={sarlavha}
          onChange={(e) => setSarlavha(e.target.value)} 
          className='w-full border border-inherit rounded-md' type="text" />
        </label>

        <label className='flex flex-col'>
          AMALLAR:
          <input
          value={amal}
          onChange={(e) => setAmal(e.target.value)} 
          className='w-full border border-inherit rounded-md' type="text" />
        </label>

        <button onClick={handleSubmit} className='border border inherit mt-3 rounded-md w-40 ml-auto'>Qo'shish</button>
      </form>

      <Card/>


    </div>
   </div>
  )
}

export default App
