const express= require ("express");
const path=require ("path")
const sqlite3= require ("sqlite3");
const {open}=require ("sqlite")
const dbPath=path.join(__dirname,"tasktracker.db")
const app=express();

app.listen(3000,()=>{
    console.log("server is running at http://localhost:3000")
})