const express = require('express');

const router = express.Router();

const tasksController = require('../controllers/taskController');

router.get('/',tasksController.getAllTasks);//Obtener datos
router.post('/',tasksController.createTask);//Agregar datos
router.put('/:id', tasksController.updateTask);//Actualizar
router.delete('/:id',tasksController.deleteTask);//Elimianr


module.exports = router;