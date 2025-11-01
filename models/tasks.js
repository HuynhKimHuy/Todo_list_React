import mongoose, { Mongoose } from 'mongoose';

const Schema = mongoose.Schema;


const tasksSchema = new Schema({
    title: {
        type: String,
        require: true,
        trim: true,
    },
    status: {
        type: String,
        enum: ["active", "complete"],
        default: "active"
    },
    completedAt: {
        type: Date,
        default: null
    },


},
    {
        // tự tạo ra createdAt và updateAt
        timestamps: true,
    }
);
// khởi tạo model
const Tasks = mongoose.model("Task",tasksSchema)

export default Tasks

