// --- CV Stations Data ---
const STATIONS = [
  { 
    name: 'About Profile', 
    pos: new THREE.Vector3(0, 22, 180), 
    text: '<h2>Eisha Shahid</h2><p><b>ADP Computer Science Student & Aspiring Developer</b></p><p style="margin-top:8px;">ADP Computer Science student at Qarshi University (3rd Semester). Learning Java programming, OOP, and web development with hands-on practical projects.</p><br><p>📍 <b>Location:</b> Qarshi University</p><a href="https://github.com/f25-adpcs-0004-eisha" target="_blank" rel="noopener noreferrer" class="modal-github-btn">🔗 Visit GitHub Profile</a>' 
  },
  { 
    name: 'Education & Academics', 
    pos: new THREE.Vector3(35, 22, 100), 
    text: '<h2>Education</h2><h3>Qarshi University</h3><p><b>Associate Degree Program in Computer Science (ADPCS)</b><br>Currently Enrolled • 3rd Semester</p><h3 style="margin-top:10px;">Core Coursework:</h3><ul><li>Data Structures & Algorithms</li><li>Object-Oriented Programming</li><li>Web Development</li><li>Computer Architecture & Networks</li></ul>' 
  },
  { 
    name: 'Technical Skills', 
    pos: new THREE.Vector3(-35, 22, 30), 
    text: '<h2>Technical Skills</h2><h3>Programming Languages:</h3><div><span class="skill-tag">Java</span><span class="skill-tag">C++</span><span class="skill-tag">JavaScript</span></div><h3>Web & Frameworks:</h3><div><span class="skill-tag">HTML5 / CSS3</span><span class="skill-tag">JavaScript</span><span class="skill-tag">Tailwind</span></div><h3>Developer Tools & DB:</h3><div><span class="skill-tag">Git / GitHub</span><span class="skill-tag">VS Code</span><span class="skill-tag">NetBeans</span><span class="skill-tag">Android Studio</span><span class="skill-tag">Java Swing</span></div>' 
  },
  { 
    name: 'Google Certificates', 
    pos: new THREE.Vector3(30, 22, -50), 
    text: '<h2>Google Certifications</h2>' +
          '<div class="cert-badge">' +
            '<div class="cert-title">Introduction to AI</div>' +
            '<div class="cert-date">Issued: Nov 1, 2026 • Authorized by <b>Google</b> via Coursera</div>' +
            '<div>Verify Certificate: <a href="https://coursera.org/verify/9WZKPYQE5T1X" target="_blank" class="cert-verify-link">https://coursera.org/verify/9WZKPYQE5T1X</a></div>' +
          '</div>' +
          '<div class="cert-badge">' +
            '<div class="cert-title">AI Fundamentals</div>' +
            '<div class="cert-date">Issued: Oct 11, 2026 • Authorized by <b>Google</b> via Coursera</div>' +
            '<div>Verify Certificate: <a href="https://coursera.org/verify/8OAGN0DLZYIR" target="_blank" class="cert-verify-link">https://coursera.org/verify/8OAGN0DLZYIR</a></div>' +
          '</div>'
  },
  { 
    name: 'Featured Projects', 
    pos: new THREE.Vector3(-30, 22, -130), 
    text: '<h2>Featured Projects</h2><h3>1. Java Ludo Game</h3><p>Graphical Ludo game using Java & Object-Oriented concepts with players, dice rolls, and turn-based movement rules.</p><h3>2. Finance Tracker Mobile App</h3><p>Planned Android application in Java & Android Studio for tracking personal income and organising expense records.</p><h3>3. Food Website</h3><p>Responsive food website developed using HTML, CSS, JavaScript, and Tailwind CSS.</p><a href="https://github.com/f25-adpcs-0004-eisha?tab=repositories" target="_blank" rel="noopener noreferrer" class="modal-github-btn">📦 View Repositories on GitHub</a>' 
  },
  { 
    name: 'Experience & History', 
    pos: new THREE.Vector3(0, 22, -200), 
    text: '<h2>Academic Experience</h2><h3>ADP Computer Science Student</h3><p><b>Qarshi University • 3rd Semester</b></p><ul><li>Learning Java, OOP, and Web Development.</li><li>Building practical skills through academic and independent projects.</li><li>Constructing 3D WebGL Metro Engine CV Portfolio.</li></ul>' 
  }
];

let targetIndex = 0;
let isMoving = false;

// --- INSTAGRAM-STYLE SMOOTH SCROLL ENGINE ---
let isScrolledToWebsite = false;

function scrollToWebsite() {
  document.body.classList.add('scrolled');
  isScrolledToWebsite = true;
}

function scrollToIntro() {
  document.body.classList.remove('scrolled');
  isScrolledToWebsite = false;
}

window.addEventListener('wheel', (event) => {
  if (event.deltaY > 0 && !isScrolledToWebsite) {
    scrollToWebsite();
  } else if (event.deltaY < 0 && isScrolledToWebsite && window.scrollY === 0) {
    scrollToIntro();
  }
}, { passive: true });

let touchStartY = 0;
window.addEventListener('touchstart', (e) => { touchStartY = e.touches[0].clientY; }, { passive: true });
window.addEventListener('touchend', (e) => {
  let touchEndY = e.changedTouches[0].clientY;
  if (touchStartY - touchEndY > 50 && !isScrolledToWebsite) scrollToWebsite();
  else if (touchEndY - touchStartY > 50 && isScrolledToWebsite) scrollToIntro();
}, { passive: true });

// --- REAL-TIME CANVAS BLINKING STARS GENERATOR ---
function initBlinkingStars() {
  const starsCanvas = document.getElementById('stars-canvas');
  if (!starsCanvas) return;
  const ctx = starsCanvas.getContext('2d');

  let width = starsCanvas.width = window.innerWidth;
  let height = starsCanvas.height = window.innerHeight;

  const stars = [];
  const starCount = 220; // Number of twinkling stars

  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.5,
      alpha: Math.random(),
      alphaChange: (Math.random() * 0.02 + 0.005) * (Math.random() < 0.5 ? 1 : -1)
    });
  }

  function drawStars() {
    ctx.clearRect(0, 0, width, height);

    stars.forEach(star => {
      star.alpha += star.alphaChange;
      if (star.alpha <= 0.1 || star.alpha >= 1) {
        star.alphaChange *= -1;
      }

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56, 189, 248, ${star.alpha.toFixed(2)})`;
      ctx.shadowBlur = star.size * 3;
      ctx.shadowColor = '#38bdf8';
      ctx.fill();
    });

    requestAnimationFrame(drawStars);
  }

  drawStars();

  window.addEventListener('resize', () => {
    width = starsCanvas.width = window.innerWidth;
    height = starsCanvas.height = window.innerHeight;
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initBlinkingStars();

  const canvas = document.getElementById('webgl-canvas');
  const loaderScreen = document.getElementById('loading-screen');

  // 1. Three.js Scene Setup
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x87ceeb);
  scene.fog = new THREE.FogExp2(0xbbe0f5, 0.0015);

  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 4000);
  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // 2. Camera Controls
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;

  // 3. Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 1.2));
  scene.add(new THREE.HemisphereLight(0xffffff, 0x1e3a8a, 0.8));

  const sunLight = new THREE.DirectionalLight(0xfffef0, 2.5);
  sunLight.position.set(300, 500, 200);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  scene.add(sunLight);

  // 4. Ground Environment
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(2000, 2000),
    new THREE.MeshStandardMaterial({ color: 0x3d7a37, roughness: 0.9 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Building Texture
  function createBuildingTexture() {
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 512; texCanvas.height = 1024;
    const ctx = texCanvas.getContext('2d');
    ctx.fillStyle = '#cbd5e1'; ctx.fillRect(0, 0, 512, 1024);
    ctx.fillStyle = '#0284c7';
    for (let y = 16; y < 990; y += 24) {
      for (let x = 16; x < 480; x += 20) {
        ctx.fillRect(x, y, 14, 16);
      }
    }
    return new THREE.CanvasTexture(texCanvas);
  }
  const bldTexture = createBuildingTexture();
  bldTexture.wrapS = THREE.RepeatWrapping;
  bldTexture.wrapT = THREE.RepeatWrapping;

  // Build City Buildings
  const cityGroup = new THREE.Group();
  for (let i = 0; i < 90; i++) {
    const height = Math.random() * 140 + 60;
    const radius = Math.random() * 10 + 7;
    const x = (Math.random() - 0.5) * 750;
    const z = (Math.random() - 0.5) * 750;
    if (Math.abs(x) < 55) continue;

    const bldGeo = new THREE.CylinderGeometry(radius * 0.7, radius, height, 32);
    const bldMat = new THREE.MeshStandardMaterial({ map: bldTexture, metalness: 0.3, roughness: 0.3 });
    const building = new THREE.Mesh(bldGeo, bldMat);
    building.position.set(x, height / 2, z);
    building.castShadow = true;
    building.receiveShadow = true;
    cityGroup.add(building);
  }
  scene.add(cityGroup);

  // 5. Tracks & Canopy Stations
  const trackPoints = STATIONS.map(s => s.pos);
  const trackCurve = new THREE.CatmullRomCurve3(trackPoints);
  const trackGeo = new THREE.TubeGeometry(trackCurve, 200, 2.2, 16, false);
  const trackMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.9, roughness: 0.1 });
  scene.add(new THREE.Mesh(trackGeo, trackMat));

  STATIONS.forEach(st => {
    const pillar = new THREE.Mesh(
      new THREE.BoxGeometry(4, st.pos.y, 4),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 })
    );
    pillar.position.set(st.pos.x, st.pos.y / 2, st.pos.z);
    scene.add(pillar);

    const canopyGeo = new THREE.CylinderGeometry(8, 8, 22, 32, 1, true, 0, Math.PI);
    const canopyMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, roughness: 0.1, transmission: 0.8, side: THREE.DoubleSide });
    const canopy = new THREE.Mesh(canopyGeo, canopyMat);
    canopy.rotation.z = Math.PI / 2;
    canopy.position.set(st.pos.x, st.pos.y + 1.8, st.pos.z);
    scene.add(canopy);
  });

  // 6. Bullet Train
  function createBulletTrain() {
    const trainGroup = new THREE.Group();
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.9, roughness: 0.1 });

    const nosePoints = [];
    for (let i = 0; i <= 15; i++) {
      const t = i / 15;
      const r = Math.sin(Math.pow(t, 0.7) * Math.PI / 2) * 1.6;
      nosePoints.push(new THREE.Vector2(r, t * 6.5));
    }
    const noseGeo = new THREE.LatheGeometry(nosePoints, 32);
    const nose = new THREE.Mesh(noseGeo, whiteMat);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 0, 5.5);
    trainGroup.add(nose);

    const body = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 13, 32), whiteMat);
    body.rotation.x = Math.PI / 2;
    body.position.set(0, 0, -1.2);
    trainGroup.add(body);

    trainGroup.scale.set(0.9, 0.9, 0.9);
    return trainGroup;
  }

  const trainGroup = createBulletTrain();
  trainGroup.position.copy(STATIONS[0].pos);
  scene.add(trainGroup);

  // Hide Loading Screen
  if (loaderScreen) {
    loaderScreen.style.opacity = '0';
    setTimeout(() => {
      loaderScreen.style.display = 'none';
    }, 500);
  }

  camera.position.set(80, 110, 240);
  controls.target.copy(trainGroup.position);

  // Navigation Handlers
  window.navigateToStation = function(idx) {
    targetIndex = idx;
    isMoving = true;
    document.getElementById('info-modal').classList.add('modal-hidden');

    const buttons = document.querySelectorAll('#station-nav-list button');
    buttons.forEach((btn, i) => {
      if (i === idx) btn.classList.add('active-station');
      else btn.classList.remove('active-station');
    });
  };

  window.closeModal = function() {
    document.getElementById('info-modal').classList.add('modal-hidden');
  };

  // Render Loop
  function animate() {
    requestAnimationFrame(animate);
    const targetPos = STATIONS[targetIndex].pos;

    if (isMoving) {
      trainGroup.position.lerp(targetPos, 0.04);
      const camTarget = new THREE.Vector3(targetPos.x + 35, targetPos.y + 25, targetPos.z + 40);
      camera.position.lerp(camTarget, 0.03);
      controls.target.lerp(trainGroup.position, 0.04);

      if (trainGroup.position.distanceTo(targetPos) < 0.6) {
        isMoving = false;
        document.getElementById('modal-content').innerHTML = STATIONS[targetIndex].text;
        document.getElementById('info-modal').classList.remove('modal-hidden');
      }
    }

    controls.update();
    renderer.render(scene, camera);
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  animate();
});