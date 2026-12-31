let todoList = []

const createTodo = (text)=>{
    const newTodo = {
        id: Date.now(),
        text: text,
    }
    todoList.push(newTodo)
    return newTodo
}

const getAllTodo = ()=>{
    return todoList
}

const deleteTodo = (id)=>{
    const deletedTodo = todoList.find((item)=>item.id === id)
    if(!deleteTodo) return null
    todoList = todoList.filter((item)=> item.id !== id)
    return deletedTodo
}

module.exports = {
    createTodo,
    getAllTodo,
    deleteTodo
}