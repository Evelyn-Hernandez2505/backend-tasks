const fs = require('fs');

const path = require('path');


const taskFile = path.join(__dirname,'../data/tasks.txt');

const readTasks = () => {
    try {
        if(!fs.existsSync(taskFile)){
            return [];
        }

        const data = fs.readFileSync(taskFile, "utf-8");
        return JSON.parse(data);

    } catch (error) {
        return  [];
    }
};

const saveTasks = (tasks) => {
    fs.writeFileSync(taskFile, JSON.stringify(tasks,null,2));

};

exports.createTask= (req ,res) =>{
    const newTask  ={
        id : Date.now(),
        title : req.body.title,
        completed : false
    }

    const tasks = readTasks();

    tasks.push(newTask);

    saveTasks(tasks);

    res.json(newTask);

} ;

exports.getAllTasks = (req ,res) => {
    const  tasks = readTasks ();
    res.json(tasks);
          
};

exports.updateTask = (req, res) => {
    let tasks = readTasks();
    const id = parseInt(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    task.completed = true; // cambia el estado

    saveTasks(tasks);

    res.json({ message: "Tarea actualizada correctamente", task });
};

exports.deleteTask = (req , res) =>{
    let tasks = readTasks();
    const id = parseInt(req.params.id);
    tasks = tasks.filter(task => task.id !== id);

    saveTasks(tasks);
    res.json({message : 'Tarea elimina con exito no ha quedado registro de esta tarea y se ha eliminado pro siempre'});
};