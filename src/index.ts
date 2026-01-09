import express,{Express} from "express";
import http from "http";
import path from "path";
import { Server } from 'socket.io';

const app:Express=express();
const server =http.createServer(app);
const io = new Server(server);

//socket.io
io.on('connection',(socket)=>{
    // console.log('A new user has connected',socket.id);
    socket.on('user-message',(message:string)=>{
        // console.log("A new User Message:- ", message);
        io.emit("user-message",message);
    });
});


app.use(express.static(path.resolve("./public")));
// app.use(express.static(path.join(__dirname, 'public')));


app.get('/',(req,res)=>{
    return res.sendFile("/public/index.html");
});
server.listen(9000,()=>console.log(`Server Started at ${9000}`));
