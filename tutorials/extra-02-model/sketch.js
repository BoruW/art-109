
import * as THREE from 'three';
import {OrbitControls} from './OrbitControls.js';
import {GLTFLoader} from './GLTFLoader.js';
const stage=document.querySelector('#stage');
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
stage.append(renderer.domElement);
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,100);
scene.background=new THREE.Color(0x211931);camera.position.set(3,1.2,4.6);
const controls=new OrbitControls(camera,renderer.domElement);
controls.minDistance=3;controls.maxDistance=10;controls.enablePan=false;
scene.add(new THREE.HemisphereLight(0xffead4,0x863ebe,1.6));
const lamp=new THREE.DirectionalLight(0xffdab5,3.2);lamp.position.set(4,3,2);scene.add(lamp);
function render(){renderer.render(scene,camera)}
controls.addEventListener('change',render);
function resize(){
 const w=stage.clientWidth,h=Math.min(innerHeight*.64,640);
 renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();render()
}
window.addEventListener('resize',resize);resize();
new GLTFLoader().load('./lantern.gltf',g=>{scene.add(g.scene);render()},undefined,()=>document.querySelector('#hint').textContent='Could not load lantern.gltf. Serve the folder through localhost.');
