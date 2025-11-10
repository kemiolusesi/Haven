// Scene, Camera, Renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Star Geometry
const starGeometry = new THREE.BufferGeometry();
const starCount = 1000;
const starPositions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount * 3; i++) {
  starPositions[i] = (Math.random() - 0.5) * 2000; // random in space
}

starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const starMaterial = new THREE.PointsMaterial({ color: 0x4ADE80, size: 1.5 });
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

camera.position.z = 1;

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  
  stars.rotation.x += 0.0004;
  stars.rotation.y += 0.0006;

  renderer.render(scene, camera);
}
animate();

// Responsive resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});


const blob = document.querySelector('.parallax-blob');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  blob.style.transform = `translateX(-50%) translateY(${scrollY * 0.3}px)`;
});
function navigateTo(page) {
  document.body.classList.add('fade-out');
  setTimeout(() => {
    window.location.href = page;
  }, 800); // matches the CSS fade timing
}

// Add this to script.js
window.addEventListener('scroll', () => {
  const blob = document.querySelector('.scroll-blob');
  const scrollY = window.scrollY;
  blob.style.transform = `translate(${scrollY / 5}px, ${scrollY / 3}px)`;
});
// 🌿 Scroll-based parallax for the blob
window.addEventListener('scroll', () => {
  const blob = document.querySelector('.scroll-blob');
  const scrollY = window.scrollY;
  const scrollX = window.scrollX;
  
  if (blob) {
    blob.style.transform = `translate(${scrollX / 10}px, ${scrollY / 5}px)`;
  }
});
