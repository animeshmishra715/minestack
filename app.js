require('dotenv').config()
const express = require('express')

const app= express()
const port = 3000

app.get('/',(req,res)=>{
  res.send('hello ')
})
app.get('/twitter',(req,res)=>{
  res.send('animesh')
})
app.listen(process.env.PORT,()=>{
  console.log(`app listenting on port ${port}`)
})