const express = require('express')
const cors = require('cors')
const router = require('./routes/todoRoutes')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors())

app.use('/api/todo', router)

app.use((req, res)=>{
    res.status(404).json({
        success: false,
        message: `Route  not found: ${req.originalUrl}`
    })
})

app.listen(PORT, ()=>{
    console.log(`server running on http://localhost:${PORT}`)
})