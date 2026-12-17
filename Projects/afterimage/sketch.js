const camera=document.querySelector('#camera'),toggle=document.querySelector('#toggle'),msg=document.querySelector('#msg');
function stopCamera(){
 camera.srcObject?.getTracks().forEach(t=>t.stop());
 camera.srcObject=null; toggle.textContent='Start camera';msg.textContent='Camera off';
}
toggle.onclick=async()=>{
 if(camera.srcObject){stopCamera();return}
 toggle.disabled=true;
 try{
  camera.srcObject=await navigator.mediaDevices.getUserMedia({video:true,audio:false});
  await camera.play(); toggle.textContent='Stop camera';msg.textContent='Camera on · local only';
  camera.srcObject.getVideoTracks()[0].onended=stopCamera;
 }catch(e){stopCamera();msg.textContent='Camera unavailable. Check permission and use HTTPS or localhost.'}
 finally{toggle.disabled=false}
};
window.addEventListener('pagehide',stopCamera);

const sample=document.createElement('canvas');sample.width=96;sample.height=60;
const ctx=sample.getContext('2d',{willReadFrequently:true});
let previous, pen, stage;
function setup(){
 stage=createCanvas(windowWidth,windowHeight);stage.parent('field');pixelDensity(1);
 colorMode(HSB,360,100,100,1);background(0);noStroke();
 document.querySelector('#clear').onclick=()=>background(0);
 const el=stage.elt;
 el.onpointermove=e=>{
  const x=e.clientX,y=e.clientY;
  pen??=[x,y];
  const n=Math.ceil(dist(...pen,x,y)/4)+1;
  for(let i=1;i<=n;i++) bloom(lerp(pen[0],x,i/n),lerp(pen[1],y,i/n),32);
  pen=[x,y];
 };
 el.onpointerleave=el.onpointerup=()=>pen=null;
}
function bloom(x,y,r){
 const hueValue=(x/width*145+frameCount*.65+178)%360;
 for(let i=4;i>0;i--){fill(hueValue,65+i*6,100,.24/i);ellipse(x,y,r*i,r*i*.63)}
 fill((hueValue+24)%360,36,100,.75);circle(x,y,r*.18);
}
function draw(){
 background(0,0,0,.036);
 if(!camera.srcObject||camera.readyState<2){previous=null;return}
 ctx.drawImage(camera,0,0,96,60);
 const pixels=ctx.getImageData(0,0,96,60).data;
 if(previous)for(let i=0;i<pixels.length;i+=4){
  let delta=Math.abs(pixels[i+1]-previous[i+1]);
  if(delta>28)bloom(width*(1-(i/4%96+.5)/96),height*(Math.floor(i/384)+.5)/60,Math.min(40,delta*.24));
 }
 previous=pixels;
}
function windowResized(){resizeCanvas(windowWidth,windowHeight);background(0)}
