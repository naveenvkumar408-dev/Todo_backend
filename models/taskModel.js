import mongoose from 'mongoose'

const taskSchema = new mongoose.Schema({
    task : {
        type : String,
        required : true,
    },
    isCompleted : {
        type : Boolean,
        default : false,
    },
}, {timestamps : true});

const taskModel = mongoose.models.Task || mongoose.model('Task',taskSchema);

export default taskModel;