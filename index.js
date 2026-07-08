require('dotenv').config()

const express = require('express')
const dbConnect = require('./configs/db')
const Student = require('./models/Student')
const app = express()

app.set('view engine','ejs')
app.set('views','views')

app.get('/',(req,res)=>{
    res.send("hello")
})
const pages = require('./routes/pagesRoute')
app.use(pages)

app.listen(3020,()=>{
    dbConnect()
});