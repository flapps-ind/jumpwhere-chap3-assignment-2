const todoController = require('../controllers/todoController')
const express = require('express')

const router = express.Router()

router.get('/', todoController.getAllTodos)

router.post('/', todoController.createTodo)

router.delete('/', todoController.deleteTodo)

module.exports = router