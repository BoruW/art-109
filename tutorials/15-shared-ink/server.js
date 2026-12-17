const express=require('express'),app=express();
const server=require('http').createServer(app);
const io=new (require('socket.io').Server)(server,{maxHttpBufferSize:2048});
app.use(express.static(__dirname+'/public'));
const lines=[];
const valid=p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<=4096);
io.on('connection',socket=>{
 socket.emit('history',lines);
 socket.on('stroke',data=>{
  const {a,b,color,size}=data||{};
  if(!valid(a)||!valid(b)||typeof color!=='string'||!/^#[0-9a-f]{6}$/i.test(color)||!Number.isInteger(size)||size<1||size>32)return;
  lines.push({a,b,color,size});
  if(lines.length>8000)lines.shift();
  io.emit('stroke',{a,b,color,size});
 });
 socket.on('wipe',()=>{lines.length=0;io.emit('history',[])});
});
server.listen(process.env.PORT||3000);
