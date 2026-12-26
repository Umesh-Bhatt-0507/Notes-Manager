const express= require("express");
const path=require("path")
const app=express();
let port=8080;

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

app.use(express.urlencoded({extended:true}))

let notes=[
    {
        title: "CN",
        content:"CN stands for computer network. It's a system of autonomous system connected together mainly for resource sharing and communication"
    }
];

app.get("/",(req,res)=>{
    res.render("home.ejs",{notes})
});

app.post("/newNote",(req,res)=>{
    let {title,content}= req.body;
    notes.push({title,content});
    res.redirect("/");
})

app.listen(port,()=>{
    console.log(`App is listen on port ${port}`);
});