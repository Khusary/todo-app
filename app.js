// require("dotenv").config();

// const express = require("express");
// const app = express();

// app.use(express.json());

// app.get("/", (req, res)=> res.send("Todo API Ready"));

// app.delete("/todos/:id", (req, res)=>{
//     const id = parseInt(req.params.id);
//     const initialLenght = todos.length;
//     todos = todos.filter((t) => t.id !== id);
//     if(todos.length === initialLenght)
//         return res.status(404).json({erro: "Not found"});
//     res.status(204).send();
// });

// const PORT = process.env.PORT;

// app.listen(PORT, ()=>{
//     console.log(`API is live on port ${PORT}`)
// })


require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

//body parsing middleware
app.use(express.json());
// app.use(express.static("public"));

let todos = [
    {id: 1, task: "Learn Node.js", completed: false},
    {id: 2, task: "Build CRUD API", completed: false}
];

app.get("/todos", (req, res)=>{
    res.status(200).json(todos);
});


//Old Post Version

// app.post("/todos", (req, res)=>{
//     const newTodo = {id: todos.length + 1, ...req.body};
//     todos.push(newTodo);
//     res.status(201).json(newTodo);
// });



//New Post Version

app.post("/todos", (req, res) => {
    const { task } = req.body;

    if (!task) {
        return res.status(400).json({ error: "Task is required" });
    }
    const newTodo = {
        id: todos.length + 1,
        task,
        completed: false
    };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});


//fetching active todos

app.get("/todos/active", (req, res) => {
    const activeTodos = todos.filter(todo => !todo.completed);
    res.status(200).json(activeTodos);
});


//updating todos

app.patch("/todos/:id", (req, res)=>{
    const todo = todos.find((t) => t.id === parseInt(req.params.id));
    if(!todo) return res.status(404).json({message: "Todo not found!"});
    Object.assign(todo, req.body);
    res.status(200).json(todo);
});


//deleting todos

app.delete("/todos/:id", (req, res)=>{
    const id = parseInt(req.params.id);
    const initialLenght = todos.length;
    todos = todos.filter((t) => t.id !== id);
    if(todos.length === initialLenght)
        return res.status(404).json({erro: "Not found"});
    res.status(204).send();
});


//fetching single todos

app.get("/todos/:id", (req, res)=>{
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);

    if(!todo) return res.status(404).json({message: "Todo not found!"});
    res.status(200).json(todo);
});

// app.get("/todos/completed", (req, res)=>{
//     const completed = todos.filter((t)=> t.completed);
//     res.json(completed);
// });



app.use((err, req, res, next)=>{
    res.status(500).json({error: "Server error!"});
});

const PORT = process.env.PORT || 3000;



app.listen(PORT, ()=>{
    console.log(`App is listening on port ${PORT}`);
});