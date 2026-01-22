import taskModel from "../models/taskModel.js";

export const getAllTask = async(req,res) => {
    try{
        const task = await taskModel.find().sort({createdAt : -1});
        res.status(200).json(task);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
}

export const createTask = async(req,res) =>{
    try{
        const {task} = req.body;

        if(!task){
            res.status(400).json({message : "Task is required"})
        }

        const newTask = await taskModel.create({task})
        res.status(200).json(newTask)
    } catch (e) {
        res.status(500).json({message : e.message});
    }
}

export const completed = async(req,res) =>{
    try{
        const updatedTask = await taskModel.findByIdAndUpdate(
            req.params.id,
            {isCompleted : true,},
            {new : true}
        );
        res.status(200).json(updatedTask);
    } catch(e){
        res.status(500).json({message : e.message});
    }
}

export const unCompleted = async(req,res) =>{
    try{
        const updatedTask = await taskModel.findByIdAndUpdate(
            req.params.id,
            {isCompleted : false},
            {new : true}
        );
        res.status(200).json(updatedTask);
    } catch(e){
        res.status(500).json({message : e.message});
    }
}