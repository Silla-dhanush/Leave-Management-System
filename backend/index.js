const express = require('express')
const dotenv = require('dotenv')
const connectDb = require("./config/db");

const app = express()
dotenv.config()

app.use(express.json())

connectDb()

app.get('/health', (req, res) => {
    console.log("server should be start")
})

const PORT  = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`server should be running on ${PORT}`)
})