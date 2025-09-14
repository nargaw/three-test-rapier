import * as THREE from 'three';
import { World, RigidBodyDesc, ColliderDesc } from '@dimforge/rapier3d';
import { setupExperience } from './experience.js';

async function init() {
  // Three.js setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer();
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  // Add a cube mesh
  const geometry = new THREE.BoxGeometry();
  const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
  const cube = new THREE.Mesh(geometry, material);
  scene.add(cube);

  camera.position.z = 5;

  // Rapier setup
  //await Rapier.init();
  const gravity = { x: 0.0, y: -9.81, z: 0.0 };
  const world = new World(gravity);

  // Create a dynamic rigid body for the cube
  const rbDesc = RigidBodyDesc.dynamic().setTranslation(0, 2, 0);
  const rigidBody = world.createRigidBody(rbDesc);
  const colliderDesc = ColliderDesc.cuboid(0.5, 0.5, 0.5);
  world.createCollider(colliderDesc, rigidBody);

  // Ground
  const groundDesc = RigidBodyDesc.fixed().setTranslation(0, -1, 0);
  const groundBody = world.createRigidBody(groundDesc);
  const groundCollider = ColliderDesc.cuboid(5, 1, 5);
  world.createCollider(groundCollider, groundBody);

  // Animation loop
  function animate() {
    requestAnimationFrame(animate);

    // Step physics
    world.step();

    // Sync Three.js mesh with Rapier body
    const position = rigidBody.translation();
    cube.position.set(position.x, position.y, position.z);

    renderer.render(scene, camera);
  }

  animate();
}

init();