const express=require("express");
const app=express();
app.use(express.json());

const students=[];          //for storing 

app.get("/",(req,res)=>{
    res.send("Hello API world");
});

app.get("/students",(req,res)=>
{
    // const students=[
    //     {
    //         id:1,
    //         name:"Ishwari",
    //         branch:"CS"
    //     },
    //     {
    //         id:2,
    //         name:"Prerna",
    //         branch:"IT"
    //     },
    //     {
    //         id:3,
    //         name:"Shrawani",
    //         branch:"AI&DS"

    //     }
    // ];
    res.json(students);
});

app.post("/students",(req,res)=>{
    students.push(req.body);
    res.json({
        message:"Student recieved successfully",
        students:students
    });
});

app.put("/students/:id",(req,res)=>{
    const id=req.params.id;
    students[id]=req.body;
    res.json(
        {
            message:"Student updated Successfully",
            students:students
        }
    );
});

app.delete("/students/:id",(req,res)=>{
    const id=req.params.id;
    students.splice(id,1);
    res.json({
        message:"Student deleted ",
        students:students
    });
});

app.listen(3000,()=>{
    console.log("Server is running on port 30000");
});