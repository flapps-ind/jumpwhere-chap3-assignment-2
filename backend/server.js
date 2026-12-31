const express = require('express')
const cors = require('cors')
const router = require('./routes/todoRoutes')
const errorHandler = require('./middleware/errorHandler')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())


app.use('/api/todo/', router)

app.use((req, res, next)=>{
    const err = new Error(`Can't find ${req.originalUrl} on the server!`)
    err.status = 'fail'
    err.statusCode = 404

    next(err)
})

app.use(errorHandler)

app.listen(PORT, ()=>{
    console.log(`server running on http://localhost:${PORT}`)
})