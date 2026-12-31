import React, { useRef, useState, useEffect } from 'react'
import Todo from './components/TodoTemp'

const App = () => {

  const [todos, setTodos] = useState([])
  const inputRef = useRef(null)

  useEffect(() => {
    getTodo()
  }, [])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) =>{
    e.preventDefault()
    const text = inputRef.current.value.trim()
    if(!text){
      setError('text not given')
      return
    }
    setError('')
    console.log(text)
    createTodo(text)
  }

  const createTodo = async (text) =>{
    setLoading(true)
    setError('')
    try{
      const response = await fetch('http://localhost:3000/api/todo/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({text: text})
      })
      if(!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      inputRef.current.value = ''
      getTodo()
    } catch(err){
      setError(err.message)
    } finally{
      setLoading(false)
    }
    
  }

  const getTodo = async () =>{
    setLoading(true)
    setError('')
    try{
      const response = await fetch('http://localhost:3000/api/todo/',
        {
        method: 'GET',
      })
    
      if(!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`)
      }
      const result = await response.json()
      setTodos(result.todos || [])
    } catch(err){
      setError(err.message)
    } finally{
      setLoading(false)
    }
  }

  const deleteTodo = async (id) =>{
    setLoading(true)
    setError('')
    try{
      const response = await fetch('http://localhost:3000/api/todo/', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({id: id})
      })
      if(!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      setTodos((prev) => prev.filter((item) => item.id !== id))
    } catch(err){
      setError(err.message)
    } finally{
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-black flex items-center justify-center'>
      <div className='bg-amber-500 w-md min-h-[550px] rounded-3xl'>
        {/* heading */}
        <div className='flex items-center ml-5 mt-5 gap-3 justify-center'>
          <img src="/todo_icon.png" alt="logo" className='w-8'/>
          <h1 className='font-sans font-bold'>ToDo List</h1>
        </div>

        {/* input section */}
        <div className='flex items-center justify-center'>
          <form onSubmit={ handleSubmit }>
            <input
              ref={ inputRef }
              type="text" 
              placeholder='Enter task' 
              className='border-2 rounded-l-full pl-5 py-3 ml-5 mt-5 w-75 border-r-0 bg-white' 
              required
            />
            <button 
              className='border-2 px-5 py-3 mr-5 mt-5 rounded-r-full border-l-0 cursor-pointer bg-amber-950 text-white border-black font-bold'
            > 
              Add +
            </button>
          </form>
        </div>

        {/* todo List */}
        <div className='flex items-center justify-center flex-col'>
          {todos.map((item) => (
            <Todo
              key= {item.id}
              id = {item.id}
              text = {item.text}
              isComplete = {item.isComplete}
              deleteTodo = {deleteTodo}
            />
          ))}
        </div>
        {/* Show loading text only when loading is true */}
        {loading && <p className='text-center text-slate-500 mt-4'>Loading tasks...</p>}

        {/* Show red error text only when error is not empty */}
        {error && <p className='text-center text-red-500 mt-4'>{error}</p>}
          
       

      </div>
    </div>
  )
}

export default App
