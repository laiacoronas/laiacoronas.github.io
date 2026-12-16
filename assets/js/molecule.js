// Tryptophan coordinates from github.com/pifparfait/qmprot_strategy, QMProt/QMProt.json.
// Edges indicate proximity-based connectivity, without bond orders.
const atoms = [
  ["O", 1.4762, -0.8154, 1.7282],
  ["O", 2.5598, -1.9472, 0.0879],
  ["N", -1.6474, 2.0044, 0.5482],
  ["N", 3.8759, 0.3655, -0.5832],
  ["C", 0.1475, 1.1323, -0.4236],
  ["C", 1.5065, 0.9845, -0.983],
  ["C", -0.8667, 0.1349, -0.3859],
  ["C", 2.5601, 0.4881, 0.0402],
  ["C", -1.9823, 0.7078, 0.2286],
  ["C", -0.3625, 2.2702, 0.1579],
  ["C", -0.9431, -1.2045, -0.8169],
  ["C", -3.1751, 0.0055, 0.4346],
  ["C", 2.2083, -0.8852, 0.586],
  ["C", -2.1298, -1.9193, -0.6176],
  ["C", -3.2274, -1.3216, -0.0012],
  ["H", 1.4724, 0.2941, -1.837],
  ["H", 1.8346, 1.9497, -1.3927],
  ["H", 2.6391, 1.1902, 0.8789],
  ["H", 0.0723, 3.2449, 0.3304],
  ["H", -2.262, 2.6639, 1.0051],
  ["H", -0.1001, -1.6864, -1.3035],
  ["H", -4.0301, 0.4699, 0.9143],
  ["H", -2.1948, -2.9522, -0.949],
  ["H", 4.5715, 0.1348, 0.1255],
  ["H", 4.1549, 1.2657, -0.9717],
  ["H", -4.1393, -1.8953, 0.1434],
  ["H", 1.2617, -1.7057, 2.0797]
];
const bonds = [[4, 5], [4, 6], [3, 7], [5, 7], [2, 8], [6, 8], [2, 9], [4, 9], [6, 10], [8, 11], [0, 12], [1, 12], [7, 12], [10, 13], [11, 14], [13, 14], [5, 15], [5, 16], [7, 17], [9, 18], [2, 19], [10, 20], [11, 21], [13, 22], [3, 23], [3, 24], [14, 25], [0, 26]];
const model = document.querySelector('.molecule');
const canvas = model.querySelector('canvas');
const ctx = canvas.getContext('2d');
const slider = model.querySelector('input');
const colors = { C: '#7986ff', N: '#29c6bd', O: '#ff805e', H: '#cbd4ec' };
const center = [1, 2, 3].map(i => {
  const values = atoms.map(atom => atom[i]);
  return (Math.min(...values) + Math.max(...values)) / 2;
});

function draw() {
  const angle = Number(slider.value) * Math.PI / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const points = atoms.map(([type, x, y, z]) => {
    x -= center[0];
    y -= center[1];
    z -= center[2];
    return {type, x: x*cos + z*sin, y, z: z*cos - x*sin};
  });
  const scale = Math.min(414 / Math.max(...points.map(p => Math.abs(p.x))),
                         275 / Math.max(...points.map(p => Math.abs(p.y))), 110);
  for (const p of points) {
    p.x = 480 + scale*p.x;
    p.y = 340 - scale*p.y;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 9;
  ctx.strokeStyle = '#a6b7e4';
  for (const [a,b] of bonds) {
    ctx.beginPath();
    ctx.moveTo(points[a].x,points[a].y);
    ctx.lineTo(points[b].x,points[b].y);
    ctx.stroke();
  }
  for (const {x,y,z,type} of points.sort((a,b) => a.z-b.z)) {
    const r = (type === 'H' ? 18 : 34) * (1 + z*.045);
    const gradient = ctx.createRadialGradient(x-r*.35,y-r*.4,0,x,y,r);
    gradient.addColorStop(0,'#fff');
    gradient.addColorStop(.45,colors[type]);
    gradient.addColorStop(1,'#263261');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  }
}

if (ctx) {
  let start;
  slider.addEventListener('input',draw);
  canvas.addEventListener('pointerdown',e => {
    canvas.setPointerCapture(e.pointerId);
    start = {x:e.clientX,angle:Number(slider.value)};
  });
  canvas.addEventListener('pointermove',e => {
    if (!start || !canvas.hasPointerCapture(e.pointerId)) return;
    const next = start.angle + (e.clientX-start.x)*360/canvas.clientWidth;
    slider.value = ((next+180)%360+360)%360-180;
    draw();
  });
  draw();
  model.querySelector('img').hidden = true;
  model.querySelector('label').hidden = canvas.hidden = false;
}
