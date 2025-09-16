import * as THREE from "three";

const size = {
  width: window.innerWidth,
  height: window.innerHeight,
};
const aspectRatio = size.width / size.height;
const target = document.querySelector(".webgl");

//scene
const scene = new THREE.Scene();

//object
const geometry = new THREE.BoxGeometry(1, 1, 1, 3, 3, 3);
const material = new THREE.MeshBasicMaterial({ color: "red", wireframe: true });
const box = new THREE.Mesh(geometry, material);
scene.add(box);


//camera
const camera = new THREE.PerspectiveCamera(75,aspectRatio);
scene.add(camera);

//render
const renderer = new THREE.WebGLRenderer({canvas:target});
renderer.setSize(size.width,size.height);
renderer.render(scene,camera);