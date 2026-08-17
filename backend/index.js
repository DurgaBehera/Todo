const express = require("express");
const { createTodos,updateTodos } = require("./types");
const app = express();
const { todo } = require("./db")
const cors =require("cors");

app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173"
}));

app.post("/todo",async function(req,res){
    const createPayload=req.body;
    const parsedPayload=createTodos.safeParse(createPayload);

    if(!parsedPayload.success){
        res.status(411).json({
            msg:"You sent the wrong inputs",
        })
        return;
    }
    //Put it in mongoDB
    await todo.create({
        title: parsedPayload.data.title,
        description: parsedPayload.data.description,
        completed:false
    })
    res.json({
        msg: "Todo created"
    })
})

app.get("/todos",async function(req,res){
    const todos = await todo.find({})
    res.json({
        todos
    })
})

app.put("/completed",async function(req,res){
    const updatePayload=req.body;
    const parsedPayload=updateTodos.safeParse(updatePayload);
    if(!parsedPayload.success){
        res.status(411).json({
            msg:"You sent the wrong inputs",
        })
        return;
    }
    await todo.updateOne({
        _id:req.body.id
    },{
        completed:true
    })
    res.json({
        msg:"Todo marked as completed"
    })
})

app.listen(3000);