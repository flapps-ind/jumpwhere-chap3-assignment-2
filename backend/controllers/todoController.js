const todoModel = require('../models/todoModel')

const createTodo = async (req, res, next)=>{
    try{
        const { text } = req.body
        if(!text || !text.trim()) return res.status(400).json({message: "text required"})
        const newTodo = await todoModel.createTodo(text)
        if(!newTodo) return res.status(500).json({message: "server error"})
        res.status(201).json({newTodo})
    } catch(err){
        next(err)
    }
}

const getAllTodos = async (req, res, next)=>{
    try{
        const todoList = await todoModel.getAllTodo()
        res.status(200).json({ todos: todoList || [] })
    } catch(err){
        next(err)
    }
}

const deleteTodo = async (req, res, next)=>{
    try{
        const { id } = req.body
        if(!id) return res.status(400).json({message: "id required"})
        const deletedTodo = await todoModel.deleteTodo(id)
        if(deletedTodo === null) return res.status(400).json({message: "requested todo doesn't exist"})
        if(!deletedTodo) return res.status(500).json({message: "server error"})
        res.status(200).json({deletedTodo})
    } catch(err){
        next(err)
    }
}

module.exports = {
    createTodo,
    getAllTodos,
    deleteTodo
}
