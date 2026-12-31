import React from 'react'

const Todo = ( { text, id, deleteTodo, isComplete } ) => {
  return (
    <div>
        <div className='flex items-center my-4 gap-2 w-96 '>
            <div className='flex flex-1 items-center cursor-pointer'>
                <img src={ isComplete ? '/tick.png': '/not_tick.png'} alt="" className='w-7'/>
                <p className= {`text-white font-bold ml-4 text-[17px] 
                ${isComplete ? "line-through": ""}`}>
                  {text}
                </p>
            </div>
            <img
              onClick={() => deleteTodo(id)}
              src="/delete.png" 
              alt="" 
              className='w-3.5 cursor-pointer'/>
        </div>
    </div>
  )
}

export default Todo
