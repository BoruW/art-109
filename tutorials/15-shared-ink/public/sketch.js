
const socket=io(),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const label=document.querySelector('#status');
let last;
socket.on('connect',()=>label.textContent='Connected');
socket.on('disconnect',()=>{label.textContent='Reconnecting';last=null});
function draw({a,b,color,size}){
 ctx.strokeStyle=color;ctx.lineWidth=size;ctx.lineCap='round';ctx.beginPath();
 ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();
}
socket.on('stroke',draw);
socket.on('history',lines=>{ctx.clearRect(0,0,1440,900);lines.forEach(draw)});
function point(e){return [1440*e.offsetX/canvas.clientWidth,900*e.offsetY/canvas.clientHeight]}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=point(e);canvas.onpointermove(e)};
canvas.onpointermove=e=>{
 if(!last||!socket.connected)return;
 const b=point(e);
 socket.emit('stroke',{a:last,b,color:document.querySelector('#ink').value,size:+document.querySelector('#size').value});last=b;
};
canvas.onlostpointercapture=()=>last=null;
document.querySelector('#wipe').onclick=()=>{if(socket.connected&&confirm('Erase the drawing for everyone?'))socket.emit('wipe')};
