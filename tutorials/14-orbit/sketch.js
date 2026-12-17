
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const ratio=document.querySelector('#ratio'),pause=document.querySelector('#pause');
let amount=105,phase=0,running=true;
canvas.onpointermove=e=>amount=20+e.offsetX/canvas.clientWidth*145;
pause.onclick=()=>{running=!running;pause.textContent=running?'Pause':'Resume'};
document.querySelector('#save').onclick=()=>{
 const a=document.createElement('a');a.download='orbit.png';a.href=canvas.toDataURL();a.click();
};
function weave(){
 if(running)phase+=.006;
 ctx.fillStyle='#140e24';ctx.fillRect(0,0,1400,800);
 for(let j=0;j<72;j++){
  ctx.beginPath();
  for(let i=0;i<=800;i++){
   const t=i*Math.PI/400,k=t*ratio.value+j*.025+phase;
   ctx.lineTo(700+430*Math.cos(t+j*.008)+amount*Math.sin(k),400+204*Math.sin(t+j*.008)+amount*Math.cos(k));
  }
  ctx.strokeStyle='hsla('+(j*1.65+277)+',95%,75%,.62)';ctx.stroke();
 }
 requestAnimationFrame(weave);
}
weave();
