const express = require('express')

const app = express()

const port = 3000

const postsRouter = require('./routers/posts')

app.use(express.static('public'))

app.use(express.json())

app.use('/posts', postsRouter)

app.use((req, res) => {
    res.status(404).json({
        error: 'Route non trovata'
    })
})

app.use((err, req, res, next) => {
    console.log(err)

    res.status(err.statusCode || 500)
    res.json({
        error: err.message,
    })
})

app.listen(port, () => {
    console.log("Server in ascolto sulla porta ", port)
})