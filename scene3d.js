/* TimeLuxe 3D watch scene (Three.js r128) */
function WatchScene(canvas, mode) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const key = new THREE.DirectionalLight(0xffe2a0, 1.4); key.position.set(4, 5, 6); scene.add(key);
  const rim = new THREE.PointLight(0x4477ff, 1.4, 40); rim.position.set(-6, -2, 4); scene.add(rim);

  const metal = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 1, roughness: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b1b1f, metalness: 0.3, roughness: 0.7 });

  // dial texture
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(256, 256, 20, 256, 256, 256);
  gr.addColorStop(0, '#16306b'); gr.addColorStop(1, '#050b20');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#e8c85a'; g.fillStyle = '#e8c85a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, big = i % 5 === 0, r1 = big ? 205 : 225;
    g.lineWidth = big ? 6 : 2; g.beginPath();
    g.moveTo(256 + Math.sin(a) * r1, 256 - Math.cos(a) * r1);
    g.lineTo(256 + Math.sin(a) * 245, 256 - Math.cos(a) * 245); g.stroke();
  }
  g.font = 'bold 54px Georgia';
  g.fillText('12', 256, 150); g.fillText('3', 370, 256); g.fillText('6', 256, 362); g.fillText('9', 142, 256);
  g.font = 'bold 26px Georgia'; g.fillText('TIMELUXE', 256, 205);
  g.font = '18px Georgia'; g.fillText('AUTOMATIC · 300M', 256, 305);

  const watch = new THREE.Group();
  const caseM = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 0.5, 64), metal); caseM.rotation.x = Math.PI / 2;
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.1, 24, 100), metal); bezel.position.z = 0.26;
  const face = new THREE.Mesh(new THREE.CircleGeometry(1.5, 64), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), roughness: 0.4 })); face.position.z = 0.26;
  const glass = new THREE.Mesh(new THREE.CircleGeometry(1.5, 64), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, roughness: 0 })); glass.position.z = 0.37;
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.35, 20), metal); crown.rotation.z = Math.PI / 2; crown.position.x = 1.8;
  watch.add(caseM, bezel, face, glass, crown);
  [1, -1].forEach((s) => {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.6, 0.22), dark); strap.position.set(0, s * 2.7, -0.05); watch.add(strap);
    for (let i = 0; i < 4; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.03, 0.24), metal); st.position.set(0, s * (1.8 + i * 0.5), -0.05); watch.add(st); }
  });
  const hand = (len, w, col, z) => {
    const p = new THREE.Group();
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, 0.04), new THREE.MeshStandardMaterial({ color: col, metalness: 0.8, roughness: 0.3 }));
    m.position.y = len / 2 - 0.15; p.add(m); p.position.z = z; return p;
  };
  const hH = hand(0.85, 0.12, 0xf0e6c8, 0.32), hM = hand(1.25, 0.08, 0xf0e6c8, 0.34), hS = hand(1.35, 0.03, 0xff3b3b, 0.36);
  watch.add(hH, hM, hS);
  scene.add(watch);

  // orbit rings
  const rings = [];
  [2.6, 3.1, 3.6].forEach((r, i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 120), new THREE.MeshBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.35 - i * 0.08 }));
    ring.rotation.x = Math.PI / 2.4 + i * 0.5; ring.rotation.y = i; watch.add(ring); rings.push(ring);
  });

  // particles
  const pts = new Float32Array(400 * 3);
  for (let i = 0; i < pts.length; i++) pts[i] = (Math.random() - 0.5) * 24;
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  const particles = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xd4af37, size: 0.05, transparent: true, opacity: 0.7 }));
  scene.add(particles);

  // scroll keyframes: p, x, y, scale, rotY, alpha, color
  const wide = () => innerWidth > 800;
  const KF = () => [
    { p: 0,    x: wide() ? 3.2 : 0,  y: wide() ? 0 : -1.6, s: 1,    ry: -0.5, a: 1,    col: 0xd4af37 },
    { p: 0.28, x: wide() ? -3.6 : 0, y: 0,                  s: 0.85, ry: 2.4,  a: 0.9,  col: 0xe0a899 },
    { p: 0.55, x: wide() ? 4.2 : 0,  y: 0,                  s: 0.6,  ry: 5.0,  a: 0.22, col: 0xc9d1d9 },
    { p: 0.85, x: 0,                 y: 0,                  s: 1.1,  ry: 8.0,  a: 0.9,  col: 0xd4af37 },
    { p: 1,    x: 0,                 y: 0,                  s: 1.2,  ry: 9.4,  a: 1,    col: 0xd4af37 }
  ];
  const lerp = (a, b, t) => a + (b - a) * t;
  const colObj = new THREE.Color(0xd4af37), tmpC = new THREE.Color();

  let mx = 0, my = 0, drag = false, lx = 0, dragY = 0;
  addEventListener('mousemove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; if (drag) { dragY += (e.clientX - lx) * 0.012; lx = e.clientX; } });
  addEventListener('mousedown', (e) => { drag = true; lx = e.clientX; });
  addEventListener('mouseup', () => (drag = false));

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();

  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    const t = clock.getElapsedTime(), d = new Date();
    const s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
    hS.rotation.z = -(s / 60) * Math.PI * 2; hM.rotation.z = -(m / 60) * Math.PI * 2; hH.rotation.z = -(h / 12) * Math.PI * 2;
    rings.forEach((r, i) => { r.rotation.z += 0.004 * (i + 1); });
    particles.rotation.y = t * 0.03; particles.rotation.x = t * 0.01;

    let tx, ty, ts, try_, ta, tcol;
    if (mode === 'scroll') {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const p = Math.min(1, Math.max(0, scrollY / max)), k = KF();
      let i = 0; while (i < k.length - 2 && p > k[i + 1].p) i++;
      const A = k[i], B = k[i + 1], u = Math.min(1, Math.max(0, (p - A.p) / (B.p - A.p)));
      const e = u * u * (3 - 2 * u);
      tx = lerp(A.x, B.x, e); ty = lerp(A.y, B.y, e); ts = lerp(A.s, B.s, e);
      try_ = lerp(A.ry, B.ry, e) + mx * 1.0 + dragY; ta = lerp(A.a, B.a, e);
      tcol = tmpC.set(A.col).lerp(new THREE.Color(B.col), e);
    } else {
      tx = wide() ? -3 : 0; ty = wide() ? 0 : 2.2; ts = wide() ? 1.1 : 0.7; try_ = -0.4 + mx * 1.6 + dragY + t * 0.25; ta = 1; tcol = colObj;
    }
    watch.position.x += (tx - watch.position.x) * 0.07;
    watch.position.y += (ty + Math.sin(t * 1.2) * 0.15 - watch.position.y) * 0.07;
    const sc = watch.scale.x + (ts * (wide() ? 1 : 0.75) - watch.scale.x) * 0.07; watch.scale.setScalar(sc);
    watch.rotation.y += (try_ - watch.rotation.y) * 0.06;
    watch.rotation.x += (0.2 + my * 0.7 - watch.rotation.x) * 0.06;
    watch.rotation.z = Math.sin(t * 0.6) * 0.06;
    metal.color.lerp(tcol, 0.08);
    canvas.style.opacity += 0; canvas.style.opacity = (parseFloat(canvas.style.opacity || 1) + (ta - parseFloat(canvas.style.opacity || 1)) * 0.08).toFixed(3);
    renderer.render(scene, camera);
  })();
}