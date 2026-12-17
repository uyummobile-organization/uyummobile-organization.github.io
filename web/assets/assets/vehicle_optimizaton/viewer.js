/* Araç Yükleme Talimatı - salt okunur 3D/2D görüntüleyici */
let viewMode = 'siparis';
let placedBoxes = [];
let vehicleDims = null;
let currentVehicleDims = null;

let scene, camera, renderer, controls;
let vehicleGroup = null;
let boxMeshes = [];
let animationId = null;
let useCanvas2D = false;
let c2d = null, ctx2d = null;
let cam2d = { rotY: 0.55, rotX: 0.38, zoom: 0.5, cx: 0, cy: 0, tx: 0, ty: 0, tz: 0 };
let canvas2dBoxes = [];
let c2dDragging = false, c2dLastX = 0, c2dLastY = 0;
let sceneInitialized = false;

const FACE_DEFS = [
  { idx: [0, 1, 2, 3], nx: 0, ny: 0, nz: -1 },
  { idx: [5, 4, 7, 6], nx: 0, ny: 0, nz: 1 },
  { idx: [4, 0, 3, 7], nx: -1, ny: 0, nz: 0 },
  { idx: [1, 5, 6, 2], nx: 1, ny: 0, nz: 0 },
  { idx: [3, 2, 6, 7], nx: 0, ny: 1, nz: 0 },
  { idx: [4, 5, 1, 0], nx: 0, ny: -1, nz: 0 },
];

/* Adım modu: yalnızca loadingOrder <= stepOrder olan kutular çizilir, stepOrder vurgulanır.
   highlightOrder: (okutma ekranı) sıradaki kutu; scanned: true olan kutular soluk çizilir. */
let stepOrder = null;
let highlightOrder = null;

function setStep(order) {
  stepOrder = order == null ? null : Number(order);
  highlightOrder = stepOrder;
  renderSavedLayout();
  const box = placedBoxes.find(b => Number(b.loadingOrder) === stepOrder);
  const info = document.getElementById('stepText');
  if (info) {
    info.textContent = box
      ? '#' + box.loadingOrder + ' ' + (box.stokAdi || '') +
        ' | x:' + Math.round(box.x) + ' y:' + Math.round(box.y) + ' z:' + Math.round(box.z) +
        (box.hassas ? ' | HASSAS' : '')
      : '';
  }
}

function setHighlight(order) {
  highlightOrder = order == null ? null : Number(order);
  renderSavedLayout();
}

function visibleBoxes() {
  if (stepOrder == null) return placedBoxes;
  return placedBoxes.filter(b => Number(b.loadingOrder) <= stepOrder);
}

function loadSavedSimulation(data) {
  if (!data) return;
  viewMode = data.viewMode || 'siparis';
  stepOrder = data.stepOrder != null ? Number(data.stepOrder) : null;
  highlightOrder = data.highlightOrder != null ? Number(data.highlightOrder) : stepOrder;
  vehicleDims = data.vehicle ? {
    en: Number(data.vehicle.icOlculer.en),
    yukseklik: Number(data.vehicle.icOlculer.yukseklik),
    boy: Number(data.vehicle.icOlculer.boy)
  } : null;
  placedBoxes = (data.placedBoxes || []).map(b => ({
    ...b,
    x: Number(b.x), y: Number(b.y), z: Number(b.z),
    w: Number(b.w), h: Number(b.h), d: Number(b.d)
  }));

  document.getElementById('titleText').textContent = 'Talimat: ' + (data.docNo || '');
  document.getElementById('metaText').textContent =
    (data.licensePlate || '') + ' | ' + placedBoxes.length + ' kutu' +
    (data.failedCount ? ' | ' + data.failedCount + ' sığmadı' : '');
  if (data.metrics) {
    document.getElementById('metricsText').textContent =
      'Doluluk: %' + Number(data.metrics.capacityPct || 0).toFixed(2);
  }

  if (!sceneInitialized) {
    initScene(() => renderSavedLayout());
  } else {
    renderSavedLayout();
  }
}

let cameraFitted = false;

function renderSavedLayout() {
  clearBoxes();
  const boxes = visibleBoxes();
  if (useCanvas2D) {
    canvas2dBoxes = boxes.slice();
  }
  updateScene();
  if (useCanvas2D) {
    // Adım geçişlerinde kullanıcının döndürdüğü açı korunur
    if (!cameraFitted) {
      fitCameraToVehicle();
      cameraFitted = true;
    }
    renderC2D();
  } else {
    boxes.forEach((box, i) => {
      const mesh = createBoxMesh(box);
      if (mesh) {
        mesh.userData.boxIndex = i;
        scene.add(mesh);
        boxMeshes.push(mesh);
      }
    });
  }
}

function initScene(callback) {
  if (sceneInitialized) {
    if (callback) callback();
    return;
  }
  const container = document.getElementById('canvas3d');

  function doInit() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(Math.round(rect.width), 400);
    const h = Math.max(Math.round(rect.height), 300);

    // Terminal görüntüleyici: Senfoni ile aynı Canvas2D motoru (offline, tutarlı)
    useCanvas2D = true;
    container.querySelectorAll('canvas').forEach(c => c.remove());
    initCanvas2D(container, w, h);
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(onResize).observe(container);
    }
    if (callback) callback();
  }

  sceneInitialized = true;
  if (container.getBoundingClientRect().width > 0) doInit();
  else requestAnimationFrame(() => setTimeout(doInit, 150));
}

function animateWebGL() {
  if (animationId) cancelAnimationFrame(animationId);
  function loop() {
    animationId = requestAnimationFrame(loop);
    if (controls) controls.update();
    if (renderer && scene && camera) renderer.render(scene, camera);
  }
  loop();
}

function onResize() {
  const container = document.getElementById('canvas3d');
  const rect = container.getBoundingClientRect();
  const w = Math.max(Math.round(rect.width), 100);
  const h = Math.max(Math.round(rect.height), 100);
  if (useCanvas2D && c2d) {
    c2d.width = w;
    c2d.height = h;
    cam2d.cx = w / 2;
    cam2d.cy = h * 0.55;
    fitCameraToVehicle();
    renderC2D();
  } else if (renderer && camera) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
}

function clearBoxes() {
  if (useCanvas2D) {
    canvas2dBoxes = [];
    return;
  }
  boxMeshes.forEach(m => scene.remove(m));
  boxMeshes = [];
}

function fitCameraToVehicle() {
  if (!currentVehicleDims || !c2d) return;
  const d = currentVehicleDims;
  const CAB_LEN = d.cabLen || 0;
  cam2d.tx = d.en / 2;
  cam2d.ty = d.yukseklik / 4;
  cam2d.tz = (d.boy - CAB_LEN) / 2;

  let minX = 0, minY = 0, minZ = -CAB_LEN;
  let maxX = d.en, maxY = d.yukseklik, maxZ = d.boy;
  canvas2dBoxes.forEach(box => {
    minX = Math.min(minX, box.x);
    minY = Math.min(minY, box.y);
    minZ = Math.min(minZ, box.z);
    maxX = Math.max(maxX, box.x + box.w);
    maxY = Math.max(maxY, box.y + box.h);
    maxZ = Math.max(maxZ, box.z + box.d);
  });

  const spanX = maxX - minX;
  const spanY = maxY - minY;
  const spanZ = maxZ - minZ;
  const maxDim = Math.max(spanX, spanY, spanZ, d.en, d.boy + CAB_LEN, d.yukseklik);
  cam2d.zoom = Math.min(c2d.width, c2d.height) / (maxDim * 2.8);
  cam2d.rotY = 0.55;
  cam2d.rotX = 0.38;
}

function updateScene() {
  if (!vehicleDims) return;

  if (useCanvas2D) {
    const CAB_LEN = Math.min(200, Math.max(120, Math.round(vehicleDims.en * 0.72)));
    currentVehicleDims = { ...vehicleDims, cabLen: CAB_LEN };
    return;
  }

  if (!scene) return;
  if (vehicleGroup) { scene.remove(vehicleGroup); vehicleGroup = null; }

  const dims = vehicleDims;
  vehicleGroup = new THREE.Group();
  const geo = new THREE.BoxGeometry(dims.en, dims.yukseklik, dims.boy);
  const wallMesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
    color: 0x0099cc, transparent: true, opacity: 0.06, side: THREE.BackSide
  }));
  wallMesh.position.set(dims.en / 2, dims.yukseklik / 2, dims.boy / 2);
  vehicleGroup.add(wallMesh);

  const lineSegs = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo),
    new THREE.LineBasicMaterial({ color: 0x0099cc })
  );
  lineSegs.position.copy(wallMesh.position);
  vehicleGroup.add(lineSegs);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(dims.en, dims.boy),
    new THREE.MeshBasicMaterial({ color: 0x0099cc, transparent: true, opacity: 0.08, side: THREE.DoubleSide })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(dims.en / 2, 0.5, dims.boy / 2);
  vehicleGroup.add(floor);

  const CAB_LEN = Math.min(200, Math.max(120, Math.round(dims.en * 0.72)));
  const CAB_H = dims.yukseklik + 20;
  const cabBodyMat = new THREE.MeshLambertMaterial({ color: 0x1a4f72 });
  const cabEdgeMat = new THREE.LineBasicMaterial({ color: 0x4a9eca });

  const addCabMesh = (geo, mat, px, py, pz, withEdge) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(px, py, pz);
    vehicleGroup.add(m);
    if (withEdge) {
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), cabEdgeMat);
      e.position.set(px, py, pz);
      vehicleGroup.add(e);
    }
  };

  addCabMesh(new THREE.BoxGeometry(dims.en, CAB_H * 0.78, CAB_LEN), cabBodyMat,
    dims.en / 2, CAB_H * 0.39, -CAB_LEN / 2, true);
  addCabMesh(new THREE.BoxGeometry(dims.en * 0.88, CAB_H * 0.28, CAB_LEN * 0.62), cabBodyMat,
    dims.en / 2, CAB_H * 0.78 + CAB_H * 0.14, -CAB_LEN * 0.50, true);

  scene.add(vehicleGroup);

  if (controls) {
    camera.position.set(-dims.en * 0.9, dims.yukseklik * 2.5, dims.boy * 1.5);
    controls.target.set(dims.en / 2, dims.yukseklik / 4, (dims.boy - CAB_LEN) / 2);
    controls.update();
  }
}

function createBoxMesh(box) {
  if (useCanvas2D) return null;
  const geo = new THREE.BoxGeometry(box.w, box.h, box.d);
  const labelLine1 = viewMode === 'siparis'
    ? box.siparisNo + '-' + (box.siparisSiraNo || 1)
    : box.sevkNo + ' / ' + box.siparisNo + '-' + (box.siparisSiraNo || 1);
  const labelLine2 = box.stokAdi || '';
  const boxColorInt = typeof box.color === 'number' ? box.color : parseInt(box.color);
  const bR = (boxColorInt >> 16) & 255, bG = (boxColorInt >> 8) & 255, bB = boxColorInt & 255;

  function makeLabelCanvas(mirror) {
    const cv = document.createElement('canvas');
    cv.width = 256; cv.height = 256;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = 'rgb(' + bR + ',' + bG + ',' + bB + ')';
    ctx.fillRect(0, 0, 256, 256);
    if (mirror) { ctx.translate(256, 0); ctx.scale(-1, 1); }
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(20, 55, 216, 146);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 24px Arial,sans-serif';
    ctx.fillText(labelLine1, 128, 105);
    ctx.font = '20px Arial,sans-serif';
    ctx.fillText(labelLine2.substring(0, 20), 128, 155);
    return new THREE.CanvasTexture(cv);
  }

  const materials = [
    new THREE.MeshLambertMaterial({ map: makeLabelCanvas(true), transparent: true, opacity: 0.92 }),
    new THREE.MeshLambertMaterial({ map: makeLabelCanvas(false), transparent: true, opacity: 0.92 }),
    new THREE.MeshLambertMaterial({ map: makeLabelCanvas(false), transparent: true, opacity: 0.92 }),
    new THREE.MeshLambertMaterial({ map: makeLabelCanvas(false), transparent: true, opacity: 0.92 }),
    new THREE.MeshLambertMaterial({ map: makeLabelCanvas(false), transparent: true, opacity: 0.92 }),
    new THREE.MeshLambertMaterial({ map: makeLabelCanvas(true), transparent: true, opacity: 0.92 }),
  ];

  const mesh = new THREE.Mesh(geo, materials);
  mesh.position.set(box.x + box.w / 2, box.y + box.h / 2, box.z + box.d / 2);
  mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x000000 })));
  return mesh;
}

/* ============ CANVAS 2D RENDERER (Senfoni ile aynı) ============ */
function initCanvas2D(container, w, h) {
  c2d = document.createElement('canvas');
  c2d.width = w;
  c2d.height = h;
  c2d.style.width = '100%';
  c2d.style.height = '100%';
  container.appendChild(c2d);
  ctx2d = c2d.getContext('2d');
  cam2d.cx = w / 2;
  cam2d.cy = h * 0.55;

  c2d.addEventListener('mousedown', (e) => {
    c2dDragging = true;
    c2dLastX = e.clientX;
    c2dLastY = e.clientY;
  });
  c2d.addEventListener('mousemove', (e) => {
    if (!c2dDragging) return;
    cam2d.rotY += (e.clientX - c2dLastX) * 0.008;
    cam2d.rotX += (e.clientY - c2dLastY) * 0.008;
    cam2d.rotX = Math.max(-1.2, Math.min(1.2, cam2d.rotX));
    c2dLastX = e.clientX;
    c2dLastY = e.clientY;
    renderC2D();
  });
  c2d.addEventListener('mouseup', () => { c2dDragging = false; });
  c2d.addEventListener('mouseleave', () => { c2dDragging = false; });
  c2d.addEventListener('wheel', (e) => {
    e.preventDefault();
    cam2d.zoom *= e.deltaY > 0 ? 0.92 : 1.08;
    cam2d.zoom = Math.max(0.05, Math.min(3, cam2d.zoom));
    renderC2D();
  }, { passive: false });

  // El terminali: tek parmak döndür, iki parmak yakınlaştır
  let pinchDist = 0;
  const touchDist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  c2d.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      c2dDragging = true;
      c2dLastX = e.touches[0].clientX;
      c2dLastY = e.touches[0].clientY;
    } else if (e.touches.length === 2) {
      c2dDragging = false;
      pinchDist = touchDist(e.touches);
    }
  }, { passive: true });
  c2d.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (e.touches.length === 1 && c2dDragging) {
      cam2d.rotY += (e.touches[0].clientX - c2dLastX) * 0.008;
      cam2d.rotX += (e.touches[0].clientY - c2dLastY) * 0.008;
      cam2d.rotX = Math.max(-1.2, Math.min(1.2, cam2d.rotX));
      c2dLastX = e.touches[0].clientX;
      c2dLastY = e.touches[0].clientY;
      renderC2D();
    } else if (e.touches.length === 2 && pinchDist > 0) {
      const dist = touchDist(e.touches);
      cam2d.zoom = Math.max(0.05, Math.min(3, cam2d.zoom * dist / pinchDist));
      pinchDist = dist;
      renderC2D();
    }
  }, { passive: false });
  c2d.addEventListener('touchend', () => { c2dDragging = false; pinchDist = 0; });
}

function projectC2D(x, y, z) {
  x -= cam2d.tx;
  y -= cam2d.ty;
  z -= cam2d.tz;
  const cosY = Math.cos(cam2d.rotY), sinY = Math.sin(cam2d.rotY);
  let rx = x * cosY + z * sinY;
  let rz = -x * sinY + z * cosY;
  const cosX = Math.cos(cam2d.rotX), sinX = Math.sin(cam2d.rotX);
  let ry = y * cosX - rz * sinX;
  let rz2 = y * sinX + rz * cosX;
  return { sx: cam2d.cx + rx * cam2d.zoom, sy: cam2d.cy - ry * cam2d.zoom, depth: rz2 };
}

function hexToRgb(hex) {
  return { r: (hex >> 16) & 255, g: (hex >> 8) & 255, b: hex & 255 };
}

function getCorners(x, y, z, w, h, d) {
  return [
    [x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z],
    [x, y, z + d], [x + w, y, z + d], [x + w, y + h, z + d], [x, y + h, z + d]
  ];
}

function drawQuad(pts, fill, stroke, lw) {
  ctx2d.beginPath();
  ctx2d.moveTo(pts[0].sx, pts[0].sy);
  for (let i = 1; i < pts.length; i++) ctx2d.lineTo(pts[i].sx, pts[i].sy);
  ctx2d.closePath();
  if (fill) { ctx2d.fillStyle = fill; ctx2d.fill(); }
  if (stroke) { ctx2d.strokeStyle = stroke; ctx2d.lineWidth = lw || 1; ctx2d.stroke(); }
}

function renderC2D() {
  if (!ctx2d) return;
  const W = c2d.width, H = c2d.height;
  ctx2d.fillStyle = '#f0f4f8';
  ctx2d.fillRect(0, 0, W, H);

  const allFaces = [];

  if (currentVehicleDims) {
    const d = currentVehicleDims;
    const corners = getCorners(0, 0, 0, d.en, d.yukseklik, d.boy);
    const proj = corners.map(c => projectC2D(c[0], c[1], c[2]));

    FACE_DEFS.forEach(f => {
      const pts = f.idx.map(i => proj[i]);
      const avgD = pts.reduce((s, p) => s + p.depth, 0) / 4;
      allFaces.push({
        pts, fill: 'rgba(0,212,170,0.04)', stroke: 'rgba(0,212,170,0.5)',
        lw: 1.5, depth: avgD, order: 0
      });
    });

    if (d.cabLen) {
      const cl = d.cabLen;
      const cH = d.yukseklik * 1.10;
      const cabCorners = getCorners(0, 0, -cl, d.en, cH * 0.78, cl);
      const cabProj = cabCorners.map(c => projectC2D(c[0], c[1], c[2]));
      FACE_DEFS.forEach(f => {
        const pts = f.idx.map(i => cabProj[i]);
        const avgD = pts.reduce((s, p) => s + p.depth, 0) / 4;
        allFaces.push({
          pts, fill: 'rgba(26,79,114,0.93)', stroke: 'rgba(74,158,202,0.9)',
          lw: 1.5, depth: avgD, order: 0
        });
      });
      const ucCorners = getCorners(d.en * 0.06, cH * 0.78, -cl * 0.81, d.en * 0.88, d.yukseklik * 0.28, cl * 0.62);
      const ucProj = ucCorners.map(c => projectC2D(c[0], c[1], c[2]));
      FACE_DEFS.forEach(f => {
        const pts = f.idx.map(i => ucProj[i]);
        const avgD = pts.reduce((s, p) => s + p.depth, 0) / 4;
        allFaces.push({
          pts, fill: 'rgba(26,79,114,0.93)', stroke: 'rgba(74,158,202,0.85)',
          lw: 1.2, depth: avgD, order: 0
        });
      });
    }

    const gridN = 8;
    const stepX = d.en / gridN, stepZ = d.boy / gridN;
    ctx2d.strokeStyle = 'rgba(0,212,170,0.1)';
    ctx2d.lineWidth = 0.5;
    for (let i = 0; i <= gridN; i++) {
      const a = projectC2D(i * stepX, 0, 0), b = projectC2D(i * stepX, 0, d.boy);
      ctx2d.beginPath(); ctx2d.moveTo(a.sx, a.sy); ctx2d.lineTo(b.sx, b.sy); ctx2d.stroke();
      const c = projectC2D(0, 0, i * stepZ), dd = projectC2D(d.en, 0, i * stepZ);
      ctx2d.beginPath(); ctx2d.moveTo(c.sx, c.sy); ctx2d.lineTo(dd.sx, dd.sy); ctx2d.stroke();
    }
  }

  canvas2dBoxes.forEach(box => {
    const corners = getCorners(box.x, box.y, box.z, box.w, box.h, box.d);
    const proj = corners.map(c => projectC2D(c[0], c[1], c[2]));
    const isHighlight = highlightOrder != null && Number(box.loadingOrder) === highlightOrder;
    const rgb = isHighlight
      ? hexToRgb(0xffd400)
      : box.scanned
        ? hexToRgb(0xb8c2cc)
        : hexToRgb(typeof box.color === 'number' ? box.color : 0x54a0ff);
    const alpha = isHighlight ? 0.97 : box.scanned ? 0.45 : 0.88;

    FACE_DEFS.forEach(f => {
      const pts = f.idx.map(i => proj[i]);
      const avgD = pts.reduce((s, p) => s + p.depth, 0) / 4;
      const dot = f.nx * 0.3 + f.ny * 0.7 + f.nz * 0.4;
      const br = Math.max(0.35, Math.min(1, 0.5 + dot * 0.5));
      const r = Math.round(rgb.r * br), g = Math.round(rgb.g * br), b = Math.round(rgb.b * br);
      allFaces.push({
        pts, fill: 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')',
        stroke: isHighlight ? '#d00000' : (box.hassas ? '#ff8c00' : 'rgba(0,0,0,0.4)'),
        lw: isHighlight ? 2.5 : (box.hassas ? 1.6 : 0.8), depth: avgD, order: 1
      });
    });
  });

  allFaces.sort((a, b) => {
    if (a.order !== b.order && a.depth === b.depth) return a.order - b.order;
    return a.depth - b.depth;
  });
  allFaces.forEach(f => drawQuad(f.pts, f.fill, f.stroke, f.lw));

  canvas2dBoxes.forEach(box => {
    const topCenter = projectC2D(box.x + box.w / 2, box.y + box.h, box.z + box.d / 2);
    const sizeRef = Math.min(box.w, box.d) * cam2d.zoom;
    if (sizeRef > 18) {
      const fs = Math.max(7, Math.min(12, sizeRef * 0.22));
      ctx2d.font = 'bold ' + fs + 'px Arial,sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillStyle = '#fff';
      let label = viewMode === 'siparis'
        ? String(box.siparisNo || '')
        : String(box.sevkNo || '') + '/' + String(box.siparisNo || '');
      ctx2d.fillText(label, topCenter.sx, topCenter.sy - 2);
    }
  });

  if (currentVehicleDims) {
    const d = currentVehicleDims;
    ctx2d.textAlign = 'center';
    ctx2d.font = '11px Arial,sans-serif';
    ctx2d.fillStyle = '#00d4aa';
    const pEn = projectC2D(d.en / 2, -18, d.boy / 2);
    ctx2d.fillText('En:' + d.en + 'cm', pEn.sx, pEn.sy);
    const pBoy = projectC2D(-22, -18, d.boy / 2);
    ctx2d.fillText('Boy:' + d.boy + 'cm', pBoy.sx, pBoy.sy);
    const pYuk = projectC2D(-28, d.yukseklik / 2, d.cabLen ? -d.cabLen / 2 : -15);
    ctx2d.fillText('Yük:' + d.yukseklik + 'cm', pYuk.sx, pYuk.sy);
    if (d.cabLen) {
      const pOn = projectC2D(d.en / 2, d.yukseklik * 1.10 + 18, -d.cabLen * 0.5);
      ctx2d.fillStyle = '#4a9eca';
      ctx2d.font = 'bold 11px Arial,sans-serif';
      ctx2d.fillText('◄ ÖN (KABİN)', pOn.sx, pOn.sy);
    }
  }
}
