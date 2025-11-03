import * as THREE from 'three';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 10, 50);

// Camera setup
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 3, 10);

// Renderer setup
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 5);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
scene.add(directionalLight);

// Ground
const groundGeometry = new THREE.PlaneGeometry(50, 50);
const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x228b22 });
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// T-Rex Construction
const trex = new THREE.Group();

// Materials
const skinMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.8 });
const darkSkinMaterial = new THREE.MeshStandardMaterial({ color: 0x654321, roughness: 0.8 });
const eyeMaterial = new THREE.MeshStandardMaterial({ color: 0xffff00 });
const pupilMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
const teethMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });

// Body
const bodyGeometry = new THREE.CapsuleGeometry(1.2, 2.5, 8, 16);
const body = new THREE.Mesh(bodyGeometry, skinMaterial);
body.rotation.z = Math.PI / 2;
body.position.set(0, 2, 0);
body.castShadow = true;
trex.add(body);

// Head
const headGeometry = new THREE.BoxGeometry(1.5, 1.2, 2);
const head = new THREE.Mesh(headGeometry, skinMaterial);
head.position.set(2, 2.5, 0);
head.castShadow = true;
trex.add(head);

// Snout
const snoutGeometry = new THREE.ConeGeometry(0.6, 1.5, 8);
const snout = new THREE.Mesh(snoutGeometry, darkSkinMaterial);
snout.rotation.z = Math.PI / 2;
snout.position.set(3.2, 2.3, 0);
snout.castShadow = true;
trex.add(snout);

// Jaw
const jawGeometry = new THREE.BoxGeometry(1.2, 0.4, 1.8);
const jaw = new THREE.Mesh(jawGeometry, darkSkinMaterial);
jaw.position.set(2.8, 1.7, 0);
jaw.castShadow = true;
trex.add(jaw);

// Teeth (upper)
for (let i = 0; i < 8; i++) {
    const toothGeometry = new THREE.ConeGeometry(0.08, 0.3, 4);
    const tooth = new THREE.Mesh(toothGeometry, teethMaterial);
    tooth.position.set(2.8 + (i * 0.15 - 0.525), 1.95, -0.8 + (i % 2) * 1.6);
    tooth.rotation.x = Math.PI;
    trex.add(tooth);
}

// Teeth (lower)
for (let i = 0; i < 8; i++) {
    const toothGeometry = new THREE.ConeGeometry(0.08, 0.3, 4);
    const tooth = new THREE.Mesh(toothGeometry, teethMaterial);
    tooth.position.set(2.8 + (i * 0.15 - 0.525), 1.5, -0.8 + (i % 2) * 1.6);
    trex.add(tooth);
}

// Eyes
const eyeGeometry = new THREE.SphereGeometry(0.2, 16, 16);
const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
leftEye.position.set(2.3, 2.8, 0.8);
trex.add(leftEye);

const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
rightEye.position.set(2.3, 2.8, -0.8);
trex.add(rightEye);

// Pupils
const pupilGeometry = new THREE.SphereGeometry(0.1, 16, 16);
const leftPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
leftPupil.position.set(2.5, 2.8, 0.8);
trex.add(leftPupil);

const rightPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
rightPupil.position.set(2.5, 2.8, -0.8);
trex.add(rightPupil);

// Tail
const tailSegments = 8;
for (let i = 0; i < tailSegments; i++) {
    const radius = 0.5 - (i * 0.05);
    const tailGeometry = new THREE.SphereGeometry(radius, 8, 8);
    const tailSegment = new THREE.Mesh(tailGeometry, darkSkinMaterial);
    tailSegment.position.set(-2 - (i * 0.6), 1.8 - (i * 0.1), 0);
    tailSegment.castShadow = true;
    trex.add(tailSegment);
}

// Arms (tiny)
const armGeometry = new THREE.CylinderGeometry(0.1, 0.15, 0.8, 8);
const leftArm = new THREE.Mesh(armGeometry, skinMaterial);
leftArm.position.set(0.8, 2.2, 0.6);
leftArm.rotation.z = Math.PI / 6;
leftArm.castShadow = true;
trex.add(leftArm);

const rightArm = new THREE.Mesh(armGeometry, skinMaterial);
rightArm.position.set(0.8, 2.2, -0.6);
rightArm.rotation.z = Math.PI / 6;
rightArm.castShadow = true;
trex.add(rightArm);

// Hands
const handGeometry = new THREE.SphereGeometry(0.15, 8, 8);
const leftHand = new THREE.Mesh(handGeometry, darkSkinMaterial);
leftHand.position.set(0.6, 1.8, 0.6);
leftHand.castShadow = true;
trex.add(leftHand);

const rightHand = new THREE.Mesh(handGeometry, darkSkinMaterial);
rightHand.position.set(0.6, 1.8, -0.6);
rightHand.castShadow = true;
trex.add(rightHand);

// Legs
const legGeometry = new THREE.CylinderGeometry(0.3, 0.35, 2, 8);
const leftUpperLeg = new THREE.Mesh(legGeometry, skinMaterial);
leftUpperLeg.position.set(-0.5, 1, 0.7);
leftUpperLeg.castShadow = true;
trex.add(leftUpperLeg);

const rightUpperLeg = new THREE.Mesh(legGeometry, skinMaterial);
rightUpperLeg.position.set(-0.5, 1, -0.7);
rightUpperLeg.castShadow = true;
trex.add(rightUpperLeg);

// Feet
const footGeometry = new THREE.BoxGeometry(0.8, 0.3, 0.6);
const leftFoot = new THREE.Mesh(footGeometry, darkSkinMaterial);
leftFoot.position.set(-0.3, 0.15, 0.7);
leftFoot.castShadow = true;
trex.add(leftFoot);

const rightFoot = new THREE.Mesh(footGeometry, darkSkinMaterial);
rightFoot.position.set(-0.3, 0.15, -0.7);
rightFoot.castShadow = true;
trex.add(rightFoot);

// Claws on feet
for (let foot of [leftFoot, rightFoot]) {
    for (let i = 0; i < 3; i++) {
        const clawGeometry = new THREE.ConeGeometry(0.08, 0.3, 4);
        const claw = new THREE.Mesh(clawGeometry, pupilMaterial);
        claw.rotation.x = Math.PI / 2;
        claw.position.set(
            foot.position.x + 0.3,
            0.15,
            foot.position.z + (i - 1) * 0.2
        );
        trex.add(claw);
    }
}

// Back spikes
for (let i = 0; i < 6; i++) {
    const spikeGeometry = new THREE.ConeGeometry(0.15, 0.4, 4);
    const spike = new THREE.Mesh(spikeGeometry, darkSkinMaterial);
    spike.position.set(-1 + i * 0.5, 3, 0);
    spike.rotation.x = Math.PI;
    trex.add(spike);
}

scene.add(trex);

// Mouse controls
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
let rotation = { x: 0, y: 0 };

renderer.domElement.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('mousemove', (e) => {
    if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;

        rotation.y += deltaX * 0.005;
        rotation.x += deltaY * 0.005;

        previousMousePosition = { x: e.clientX, y: e.clientY };
    }
});

renderer.domElement.addEventListener('mouseup', () => {
    isDragging = false;
});

// Zoom
renderer.domElement.addEventListener('wheel', (e) => {
    e.preventDefault();
    camera.position.z += e.deltaY * 0.01;
    camera.position.z = Math.max(5, Math.min(20, camera.position.z));
});

// Touch controls
let touchStartDistance = 0;
renderer.domElement.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
        isDragging = true;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    } else if (e.touches.length === 2) {
        touchStartDistance = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
        );
    }
});

renderer.domElement.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (e.touches.length === 1 && isDragging) {
        const deltaX = e.touches[0].clientX - previousMousePosition.x;
        const deltaY = e.touches[0].clientY - previousMousePosition.y;

        rotation.y += deltaX * 0.005;
        rotation.x += deltaY * 0.005;

        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    } else if (e.touches.length === 2) {
        const currentDistance = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
        );
        const delta = currentDistance - touchStartDistance;
        camera.position.z -= delta * 0.01;
        camera.position.z = Math.max(5, Math.min(20, camera.position.z));
        touchStartDistance = currentDistance;
    }
}, { passive: false });

renderer.domElement.addEventListener('touchend', () => {
    isDragging = false;
});

// Window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation
let time = 0;
function animate() {
    requestAnimationFrame(animate);

    time += 0.01;

    // Apply rotation
    trex.rotation.y = rotation.y;
    trex.rotation.x = rotation.x;

    // Idle animation
    trex.position.y = Math.sin(time * 2) * 0.1;
    head.rotation.y = Math.sin(time) * 0.1;
    jaw.rotation.x = Math.sin(time * 3) * 0.05 - 0.1;

    renderer.render(scene, camera);
}

animate();
