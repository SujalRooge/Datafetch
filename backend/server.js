const express=require('express');
// const cors=require('cors');
// app.use(cors());

const app=express();

app.get('/api/jokes',(req,res)=>{
    const jokes=[
        {
            title:"why dont scientist trust atomas",
            content:"because they make u eveything up"
        },
        {
            title:"what do you call fake spagetti",
            content:"an impasta"
        },
        {
            title:"what do you call a belt made of watches",
            content:"a waist of time"
        },
        {
            title:"what do you call a pile of cats",
            content:"a meowntain"
        }
    ]


    res.json(jokes);
});

app.listen(5000,()=>{
    console.log(`http://localhost:5000`);
})