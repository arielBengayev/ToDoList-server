const { DataTypes } = require('sequelize')
const sequelize = require('../db')

const ToDoModel = sequelize.define('tasks', {
  task: {
    type: DataTypes.STRING,
    allowNull: false
  }
})

module.exports = ToDoModel