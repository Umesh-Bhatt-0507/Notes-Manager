const express= require("express");
const app=express();
const path=require("path")
const { v4:uuidv4 } = require('uuid');
const methodOverride=require("method-override")

let port=8080;

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"/public/css")))
app.use(express.static(path.join(__dirname,"/public/js")))
app.use(methodOverride('_method'));


let notes=[
    {
        id:uuidv4(),
        title: "CN",
        content:"CN stands for computer network. It's a system of autonomous system connected together mainly for resource sharing and communication"
    }
];

app.get("/",(req,res)=>{
    res.render("home.ejs",{notes})
});

app.post("/newNote",(req,res)=>{
    let {title,content}= req.body;
    let id=uuidv4();
    notes.push({id,title,content});
    res.redirect("/");
})

app.delete("/delete/:id",(req,res)=>{
    console.log("Here")
    let {id}=req.params;
    notes=notes.filter((note)=> note.id!=id);
    res.redirect("/");
})

app.get("/edit/:id",(req,res)=>{
    let {id}=req.params;
    curr=notes.find((note)=> note.id==id);
    console.log(curr)
    res.render("edit.ejs",{curr});
})

app.patch("/edit/:id",(req,res)=>{
    let {id}=req.params;
    let {title,content}= req.body;
    let note=notes.find((note)=> note.id === id);
    note.content=content;
    note.title=title;
    res.redirect("/");
})

app.get("/notes/:id",(req,res)=>{
    let {id} =req.params;
    note=notes.find((note)=> note.id===id);
    res.render("note.ejs",{note});
})

app.listen(port,()=>{
    console.log(`App is listen on port ${port}`);
});