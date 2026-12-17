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

const film=document.querySelector('#film');
film.onmouseenter=()=>film.play().catch(()=>{});
film.onmouseleave=()=>film.pause();
