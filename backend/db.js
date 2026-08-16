/*
Todo{
    title: string,
    description: string,
    completed:boolean,
}

*/

const mongoose=require("mongoose");
require("dotenv").config();

const db_url = process.env.MONGO_URI;

mongoose.connect(db_url);
const todoSchema = mongoose.Schema({
    title:String,
    description:String,
    completed:Boolean

})

const todo = mongoose.model('todos',todoSchema)

module.exports = {
    todo
}