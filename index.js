const express = require('express') 
const sequelize = require('./db')
const cors = require('cors')
const dotenv = require('dotenv').config()
const ToDoModel = require('./Models/ToDo')

const app = express()
app.use(cors())
app.use(express.json())

app.get('/get', async (req, res) => {
  try{
    const result = await ToDoModel.findAll()
    res.json(result)
  } catch(err) { 
      res.status(500).json({ message: "Internal server error" })
  }
})

app.post('/add', async (req, res) => {
  try{
    const task = req.body
    const result = await ToDoModel.create(task)
     res.json(result)
  } catch (err) { 
      res.status(500).json({ message: "Internal server error" })
  }
})

app.delete('/delete/:id' , async (req, res) => {
  try{
    const id = req.params.id 
    const result = await ToDoModel.destroy({ where: { id } })
    res.json(result) 
  } catch (err) {
      res.status(500).json({ message: "Internal server error" })
  }
})

const PORT = process.env.PORT || 6001

sequelize.sync()
  .then(() => { app.listen(PORT) })
  .catch((err) => console.log(`${err} did not connect`))