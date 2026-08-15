const express = require('express')
const app = express()
const dotenv = require('dotenv')
dotenv.config();
const cors = require('cors')
const mongoose = require('mongoose')

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.DB)
        console.log(`DB connected`)
    } catch (error) {
        console.log(`Error in connecting db`)
    }
}

dbConnection()

app.use(cors({
    origin: '*'
}))

app.get('/message', (req, res) => {
    res.send({
        message: 'From backend'
    })
})

app.listen(process.env.PORT || 5000, () => {
    console.log(`Running on `, process.env.PORT)
})