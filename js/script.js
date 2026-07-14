// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  DATA — 10 long, map-like routes with place names
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const ROUTES = [{
    id: 'north',
    name: 'Northern Corridor',
    color: '#4cdf8b',
    points: [
        [800, 500], [810, 460], [840, 420], [880, 380],
        [920, 340], [960, 310], [1020, 280], [1080, 250],
        [1140, 220], [1200, 190], [1260, 160], [1320, 140],
        [1380, 120], [1440, 100]
    ],
    waypoints: [
        { id: 'n1', label: 'Hub', status: 'completed' },
        { id: 'n2', label: 'North Gate', status: 'completed' },
        { id: 'n3', label: 'Pine Valley', status: 'completed' },
        { id: 'n4', label: 'Mountain Pass', status: 'current' },
        { id: 'n5', label: 'Silver Lake', status: 'pending' },
        { id: 'n6', label: 'Frostbite', status: 'pending' },
        { id: 'n7', label: 'Tundra', status: 'pending' },
        { id: 'n8', label: 'Arctic Outpost', status: 'pending' }
    ],
    shipments: []
}, {
    id: 'east',
    name: 'Eastern Route',
    color: '#5b9aff',
    points: [
        [800, 500], [820, 520], [850, 550], [890, 580],
        [930, 610], [980, 640], [1040, 670], [1100, 700],
        [1160, 730], [1220, 760], [1280, 790], [1340, 810],
        [1400, 830], [1460, 850]
    ],
    waypoints: [
        { id: 'e1', label: 'Hub', status: 'completed' },
        { id: 'e2', label: 'East Junction', status: 'completed' },
        { id: 'e3', label: 'Riverside', status: 'completed' },
        { id: 'e4', label: 'Green Valley', status: 'current' },
        { id: 'e5', label: 'Portside', status: 'pending' },
        { id: 'e6', label: 'Bayview', status: 'pending' },
        { id: 'e7', label: 'Ocean City', status: 'pending' },
        { id: 'e8', label: 'Lighthouse', status: 'pending' }
    ],
    shipments: []
}, {
    id: 'south',
    name: 'Southern Route',
    color: '#f5b042',
    points: [
        [800, 500], [780, 540], [750, 580], [720, 620],
        [690, 660], [660, 700], [620, 740], [580, 780],
        [540, 810], [500, 840], [460, 860], [420, 880],
        [380, 900], [340, 920]
    ],
    waypoints: [
        { id: 's1', label: 'Hub', status: 'completed' },
        { id: 's2', label: 'South Gate', status: 'completed' },
        { id: 's3', label: 'Sunset Hill', status: 'completed' },
        { id: 's4', label: 'Coastal Town', status: 'current' },
        { id: 's5', label: 'Harbor', status: 'pending' },
        { id: 's6', label: 'Palm Beach', status: 'pending' },
        { id: 's7', label: 'Tropical Isle', status: 'pending' },
        { id: 's8', label: 'End of the World', status: 'pending' }
    ],
    shipments: []
}, {
    id: 'west',
    name: 'Western Route',
    color: '#a29bfe',
    points: [
        [800, 500], [770, 480], [730, 450], [680, 420],
        [620, 390], [560, 360], [500, 330], [440, 300],
        [380, 270], [320, 240], [260, 210], [200, 180],
        [140, 150], [80, 120]
    ],
    waypoints: [
        { id: 'w1', label: 'Hub', status: 'completed' },
        { id: 'w2', label: 'West Gate', status: 'completed' },
        { id: 'w3', label: 'Canyon View', status: 'completed' },
        { id: 'w4', label: 'Desert Oasis', status: 'current' },
        { id: 'w5', label: 'Border Post', status: 'pending' },
        { id: 'w6', label: 'Frontier', status: 'pending' },
        { id: 'w7', label: 'Wild West', status: 'pending' },
        { id: 'w8', label: 'Pacific Rim', status: 'pending' }
    ],
    shipments: []
}, {
    id: 'transcontinental',
    name: 'Transcontinental Corridor',
    color: '#ff6b6b',
    points: [
        [120, 150], [160, 180], [200, 220], [250, 270],
        [310, 320], [380, 360], [450, 400], [530, 430],
        [610, 460], [700, 480], [800, 500], [900, 520],
        [1000, 540], [1080, 560], [1160, 580], [1240, 600],
        [1320, 620], [1400, 640], [1480, 660]
    ],
    waypoints: [
        { id: 't1', label: 'West Coast', status: 'completed' },
        { id: 't2', label: 'Redwood', status: 'completed' },
        { id: 't3', label: 'Sierra', status: 'completed' },
        { id: 't4', label: 'Great Basin', status: 'completed' },
        { id: 't5', label: 'Rockies', status: 'current' },
        { id: 't6', label: 'Plains', status: 'pending' },
        { id: 't7', label: 'Midwest', status: 'pending' },
        { id: 't8', label: 'Great Lakes', status: 'pending' },
        { id: 't9', label: 'Appalachia', status: 'pending' },
        { id: 't10', label: 'East Coast', status: 'pending' }
    ],
    shipments: []
}, {
    id: 'coastal',
    name: 'Coastal Scenic Route',
    color: '#ff9f43',
    points: [
        [120, 150], [140, 200], [180, 250], [230, 290],
        [290, 330], [360, 370], [440, 400], [530, 430],
        [620, 450], [720, 470], [820, 490], [920, 510],
        [1020, 530], [1120, 550], [1220, 570], [1320, 590],
        [1420, 610], [1480, 660]
    ],
    waypoints: [
        { id: 'c1', label: 'West Coast', status: 'completed' },
        { id: 'c2', label: 'Cliffside', status: 'completed' },
        { id: 'c3', label: 'Beach Town', status: 'completed' },
        { id: 'c4', label: 'Lighthouse Point', status: 'current' },
        { id: 'c5', label: 'Sunset Cove', status: 'pending' },
        { id: 'c6', label: 'Marina', status: 'pending' },
        { id: 'c7', label: 'Seaside', status: 'pending' },
        { id: 'c8', label: 'East Coast', status: 'pending' }
    ],
    shipments: []
}, {
    id: 'mountain',
    name: 'Mountain Pass Route',
    color: '#00d2d3',
    points: [
        [800, 500], [820, 460], [860, 420], [900, 390],
        [940, 370], [980, 360], [1020, 370], [1050, 400],
        [1070, 440], [1080, 480], [1090, 520], [1080, 570],
        [1060, 620], [1030, 660], [990, 690], [950, 710],
        [900, 730], [850, 740], [800, 740]
    ],
    waypoints: [
        { id: 'm1', label: 'Hub', status: 'completed' },
        { id: 'm2', label: 'Base Camp', status: 'completed' },
        { id: 'm3', label: 'Switchback 1', status: 'completed' },
        { id: 'm4', label: 'Eagle\'s Nest', status: 'current' },
        { id: 'm5', label: 'Frozen Lake', status: 'pending' },
        { id: 'm6', label: 'Summit', status: 'pending' },
        { id: 'm7', label: 'Descent', status: 'pending' },
        { id: 'm8', label: 'Valley View', status: 'pending' },
        { id: 'm9', label: 'Ranger Station', status: 'pending' },
        { id: 'm10', label: 'Mountain End', status: 'pending' }
    ],
    shipments: []
}, {
    id: 'plains',
    name: 'Great Plains Route',
    color: '#ffc048',
    points: [
        [200, 300], [280, 315], [360, 330], [440, 345],
        [520, 360], [600, 375], [680, 390], [760, 405],
        [840, 420], [920, 435], [1000, 450], [1080, 465],
        [1160, 480], [1240, 495], [1320, 510], [1400, 525]
    ],
    waypoints: [
        { id: 'p1', label: 'Prairie Start', status: 'completed' },
        { id: 'p2', label: 'Grain Silo', status: 'completed' },
        { id: 'p3', label: 'Wind Farm', status: 'completed' },
        { id: 'p4', label: 'Cattle Ranch', status: 'current' },
        { id: 'p5', label: 'Crossroads', status: 'pending' },
        { id: 'p6', label: 'Oil Town', status: 'pending' },
        { id: 'p7', label: 'Mid-Plains', status: 'pending' },
        { id: 'p8', label: 'County Seat', status: 'pending' },
        { id: 'p9', label: 'Rail Yard', status: 'pending' },
        { id: 'p10', label: 'Metro East', status: 'pending' }
    ],
    shipments: []
}, {
    id: 'ring',
    name: 'Ring Road Bypass',
    color: '#ff9ff3',
    points: [
        [600, 300], [700, 200], [900, 200], [1100, 300],
        [1200, 500], [1100, 700], [900, 800], [700, 800],
        [500, 700], [400, 500], [500, 300], [600, 300]
    ],
    waypoints: [
        { id: 'r1', label: 'West Gate', status: 'completed' },
        { id: 'r2', label: 'North Star', status: 'completed' },
        { id: 'r3', label: 'East Gate', status: 'completed' },
        { id: 'r4', label: 'Sunrise', status: 'current' },
        { id: 'r5', label: 'South Gate', status: 'pending' },
        { id: 'r6', label: 'Sunset', status: 'pending' },
        { id: 'r7', label: 'Westend', status: 'pending' },
        { id: 'r8', label: 'Midway', status: 'pending' }
    ],
    shipments: []
}, {
    id: 'southcoast',
    name: 'Southern Coastal Highway',
    color: '#54a0ff',
    points: [
        [100, 800], [180, 820], [260, 840], [340, 860],
        [420, 880], [500, 895], [580, 905], [660, 915],
        [740, 920], [820, 925], [900, 925], [980, 920],
        [1060, 910], [1140, 895], [1220, 875], [1300, 850],
        [1380, 820], [1460, 780]
    ],
    waypoints: [
        { id: 'sc1', label: 'Baja', status: 'completed' },
        { id: 'sc2', label: 'Acapulco', status: 'completed' },
        { id: 'sc3', label: 'Puerto Vallarta', status: 'completed' },
        { id: 'sc4', label: 'Manzanillo', status: 'current' },
        { id: 'sc5', label: 'Zihuatanejo', status: 'pending' },
        { id: 'sc6', label: 'Huatulco', status: 'pending' },
        { id: 'sc7', label: 'Belize City', status: 'pending' },
        { id: 'sc8', label: 'Cancun', status: 'pending' },
        { id: 'sc9', label: 'Miami', status: 'pending' },
        { id: 'sc10', label: 'Savannah', status: 'pending' },
        { id: 'sc11', label: 'Charleston', status: 'pending' },
        { id: 'sc12', label: 'Norfolk', status: 'pending' }
    ],
    shipments: []
}];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  INITIAL SEED SHIPMENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const seedShipments = [
    { id: 'SHP-101', routeId: 'north', status: 'in-transit', progress: 0.45, details: { origin: 'Hub', destination: 'Arctic Outpost', driver: 'Alice Cooper', vehicle: 'TR-101', eta: '2026-07-14 18:30' } },
    { id: 'SHP-102', routeId: 'north', status: 'delivered', progress: 1.0, details: { origin: 'Hub', destination: 'Mountain Pass', driver: 'Bob Marley', vehicle: 'TR-102', eta: '2026-07-13 09:15' } },
    { id: 'SHP-201', routeId: 'east', status: 'in-transit', progress: 0.68, details: { origin: 'Hub', destination: 'Lighthouse', driver: 'Charlie Duke', vehicle: 'TR-201', eta: '2026-07-15 11:45' } },
    { id: 'SHP-202', routeId: 'east', status: 'pending', progress: 0.0, details: { origin: 'Hub', destination: 'Green Valley', driver: 'Diana Prince', vehicle: 'TR-202', eta: '2026-07-16 08:00' } },
    { id: 'SHP-301', routeId: 'south', status: 'in-transit', progress: 0.38, details: { origin: 'Hub', destination: 'End of the World', driver: 'Evan Wright', vehicle: 'TR-301', eta: '2026-07-15 22:10' } },
    { id: 'SHP-302', routeId: 'south', status: 'delivered', progress: 1.0, details: { origin: 'Hub', destination: 'Coastal Town', driver: 'Fiona Gallagher', vehicle: 'TR-302', eta: '2026-07-12 14:20' } },
    { id: 'SHP-303', routeId: 'south', status: 'delayed', progress: 0.45, details: { origin: 'Hub', destination: 'Sunset Hill', driver: 'George Costanza', vehicle: 'TR-303', eta: '2026-07-15 19:30' } },
    { id: 'SHP-401', routeId: 'west', status: 'in-transit', progress: 0.88, details: { origin: 'Hub', destination: 'Pacific Rim', driver: 'Hannah Montana', vehicle: 'TR-401', eta: '2026-07-14 23:55' } },
    { id: 'SHP-402', routeId: 'west', status: 'pending', progress: 0.0, details: { origin: 'Hub', destination: 'Desert Oasis', driver: 'Ian Malcolm', vehicle: 'TR-402', eta: '2026-07-16 10:30' } },
    { id: 'SHP-501', routeId: 'transcontinental', status: 'in-transit', progress: 0.45, details: { origin: 'West Coast', destination: 'East Coast', driver: 'Long Haul Larry', vehicle: 'TR-501', eta: '2026-07-18 16:20' } },
    { id: 'SHP-502', routeId: 'transcontinental', status: 'in-transit', progress: 0.78, details: { origin: 'West Coast', destination: 'East Coast', driver: 'Cross Country Carl', vehicle: 'TR-502', eta: '2026-07-16 09:45' } },
    { id: 'SHP-601', routeId: 'coastal', status: 'in-transit', progress: 0.55, details: { origin: 'West Coast', destination: 'East Coast', driver: 'Coastal Carrie', vehicle: 'TR-601', eta: '2026-07-17 14:00' } },
    { id: 'SHP-701', routeId: 'mountain', status: 'in-transit', progress: 0.35, details: { origin: 'Hub', destination: 'Mountain End', driver: 'Rocky Road', vehicle: 'TR-701', eta: '2026-07-19 08:00' } },
    { id: 'SHP-801', routeId: 'plains', status: 'in-transit', progress: 0.62, details: { origin: 'Prairie Start', destination: 'Metro East', driver: 'Flat Land Fred', vehicle: 'TR-801', eta: '2026-07-16 12:00' } },
    { id: 'SHP-901', routeId: 'ring', status: 'in-transit', progress: 0.25, details: { origin: 'West Gate', destination: 'Sunrise', driver: 'Loop Larry', vehicle: 'TR-901', eta: '2026-07-17 15:00' } },
    { id: 'SHP-1001', routeId: 'southcoast', status: 'in-transit', progress: 0.48, details: { origin: 'Baja', destination: 'Norfolk', driver: 'Coastal Carol', vehicle: 'TR-1001', eta: '2026-07-20 20:00' } }
];

seedShipments.forEach(s => {
    const route = ROUTES.find(r => r.id === s.routeId);
    if (route) {
        route.shipments.push(s);
    }
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  STATE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
let activeShipmentId = null;
const vehiclePositions = {};
let routePaths = {};
let deleteTargetId = null;
const defaultViewBox = '0 0 1600 1000';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  HELPERS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function getPointOnPath(pathEl, t) {
    const len = pathEl.getTotalLength();
    const pt = pathEl.getPointAtLength(t * len);
    return { x: pt.x, y: pt.y };
}

function buildPathD(points) {
    if (!points || points.length < 2) return '';
    let d = `M ${points[0][0]} ${points[0][1]}`;
    for (let i = 1; i < points.length; i++) {
        d += ` L ${points[i][0]} ${points[i][1]}`;
    }
    return d;
}

function formatTime(d) {
    return d.toTimeString().slice(0, 8);
}

function statusLabel(st) {
    const map = { 'in-transit': 'In Transit', 'delivered': 'Delivered', 'pending': 'Pending', 'delayed': 'Delayed' };
    return map[st] || st;
}

function getAllShipments() {
    const all = [];
    ROUTES.forEach(r => {
        r.shipments.forEach(s => {
            all.push({
                ...s,
                routeName: r.name,
                routeColor: r.color,
                routeId: r.id,
                waypoints: r.waypoints,
            });
        });
    });
    return all;
}

function getShipmentById(id) {
    return getAllShipments().find(s => s.id === id);
}

function getWaypointIndexForProgress(progress, numWaypoints) {
    if (progress >= 1) return numWaypoints - 1;
    if (progress <= 0) return 0;
    return Math.floor(progress * (numWaypoints - 1));
}

function updateShipmentProgress(vid, prog) {
    for (const route of ROUTES) {
        const shipIdx = route.shipments.findIndex(s => s.id === vid);
        if (shipIdx !== -1) {
            route.shipments[shipIdx].progress = prog;
            return true;
        }
    }
    return false;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  ZOOM FUNCTIONS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function getRouteBounds(routeId) {
    const route = ROUTES.find(r => r.id === routeId);
    if (!route) return null;
    const pts = route.points;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    pts.forEach(([x, y]) => {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
    });
    const padding = 80;
    return { x: minX - padding, y: minY - padding, width: maxX - minX + padding * 2, height: maxY - minY + padding * 2 };
}

function zoomToRoute(routeId) {
    const bounds = getRouteBounds(routeId);
    if (!bounds) return;
    const svg = document.getElementById('mapSvg');
    svg.setAttribute('viewBox', `${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}`);
}

function resetZoom() {
    const svg = document.getElementById('mapSvg');
    svg.setAttribute('viewBox', defaultViewBox);
}

// ─── Manual Zoom ───
function zoomIn() {
    const svg = document.getElementById('mapSvg');
    const vb = svg.getAttribute('viewBox') || defaultViewBox;
    const parts = vb.split(' ').map(Number);
    let [x, y, w, h] = parts;
    if (parts.length === 4) {
        const cx = x + w / 2;
        const cy = y + h / 2;
        const newW = w * 0.8;
        const newH = h * 0.8;
        const newX = cx - newW / 2;
        const newY = cy - newH / 2;
        svg.setAttribute('viewBox', `${newX} ${newY} ${newW} ${newH}`);
    }
}

function zoomOut() {
    const svg = document.getElementById('mapSvg');
    const vb = svg.getAttribute('viewBox') || defaultViewBox;
    const parts = vb.split(' ').map(Number);
    let [x, y, w, h] = parts;
    if (parts.length === 4) {
        const cx = x + w / 2;
        const cy = y + h / 2;
        const newW = w * 1.25;
        const newH = h * 1.25;
        const newX = cx - newW / 2;
        const newY = cy - newH / 2;
        svg.setAttribute('viewBox', `${newX} ${newY} ${newW} ${newH}`);
    }
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  RENDER MAP (SVG)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function renderMap() {
    const routesLayer = document.getElementById('routesLayer');
    const waypointsLayer = document.getElementById('waypointsLayer');
    const vehiclesLayer = document.getElementById('vehiclesLayer');
    const destinationLayer = document.getElementById('destinationMarkers');

    routesLayer.innerHTML = '';
    waypointsLayer.innerHTML = '';
    vehiclesLayer.innerHTML = '';
    destinationLayer.innerHTML = '';

    ROUTES.forEach((route) => {
        const pts = route.points;
        const color = route.color;
        const d = buildPathD(pts);

        const glow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        glow.setAttribute('d', d);
        glow.setAttribute('class', 'route-path-glow');
        glow.setAttribute('stroke', color);
        routesLayer.appendChild(glow);

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        path.setAttribute('class', 'route-path');
        path.setAttribute('stroke', color);
        path.dataset.routeId = route.id;
        routesLayer.appendChild(path);

        route._pathEl = path;
        routePaths[route.id] = path;

        // Waypoints
        route.waypoints.forEach((wp, idx) => {
            const pointIdx = Math.min(idx, pts.length - 1);
            const cx = pts[pointIdx][0];
            const cy = pts[pointIdx][1];

            const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            g.setAttribute('class', 'waypoint-group');
            g.dataset.wpId = wp.id;
            g.dataset.routeId = route.id;

            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', cx);
            circle.setAttribute('cy', cy);
            circle.setAttribute('r', idx === 0 ? 8 : 6);
            circle.setAttribute('class', `waypoint-dot ${wp.status}`);
            g.appendChild(circle);

            if (idx > 0) {
                const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                text.setAttribute('x', cx);
                text.setAttribute('y', cy + 18);
                text.setAttribute('class', 'waypoint-label');
                text.textContent = wp.label;
                g.appendChild(text);
            }

            waypointsLayer.appendChild(g);
        });

        // Destination marker
        const lastPt = pts[pts.length - 1];
        const destGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        destGroup.setAttribute('class', 'destination-marker');
        const flag = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        flag.setAttribute('x', lastPt[0] - 8);
        flag.setAttribute('y', lastPt[1] - 18);
        flag.setAttribute('width', 16);
        flag.setAttribute('height', 12);
        flag.setAttribute('rx', 2);
        flag.setAttribute('class', 'flag');
        destGroup.appendChild(flag);
        const pole = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        pole.setAttribute('x1', lastPt[0]);
        pole.setAttribute('y1', lastPt[1] - 22);
        pole.setAttribute('x2', lastPt[0]);
        pole.setAttribute('y2', lastPt[1] + 4);
        pole.setAttribute('stroke', '#aabbdd');
        pole.setAttribute('stroke-width', 2);
        destGroup.appendChild(pole);
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', lastPt[0]);
        label.setAttribute('y', lastPt[1] - 26);
        label.setAttribute('class', 'label');
        label.textContent = '🏁 Destination';
        destGroup.appendChild(label);
        destinationLayer.appendChild(destGroup);
    });

    createVehicleMarkers();
}

function createVehicleMarkers() {
    const vehiclesLayer = document.getElementById('vehiclesLayer');
    vehiclesLayer.innerHTML = '';
    for (const key in vehiclePositions) delete vehiclePositions[key];

    const all = getAllShipments();
    all.forEach(ship => {
        const route = ROUTES.find(r => r.id === ship.routeId);
        if (!route || !route._pathEl) return;

        let prog = ship.progress || 0;
        const pos = getPointOnPath(route._pathEl, prog);
        const color = ship.routeColor;
        const vid = ship.id;

        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'vehicle-group');
        g.dataset.shipmentId = vid;

        const trail = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        trail.setAttribute('class', 'vehicle-trail');
        trail.setAttribute('d', '');
        g.appendChild(trail);

        const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        ring.setAttribute('r', 16);
        ring.setAttribute('class', 'vehicle-ring');
        ring.setAttribute('stroke', color);
        g.appendChild(ring);

        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('r', 8);
        dot.setAttribute('class', 'vehicle-dot');
        dot.setAttribute('fill', color);
        g.appendChild(dot);

        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', 0);
        label.setAttribute('y', -26);
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('class', 'vehicle-label');
        let labelText = ship.id;
        if (ship.status === 'in-transit') {
            labelText += ' 🔄';
            label.setAttribute('class', 'vehicle-label current-label');
        }
        label.textContent = labelText;
        g.appendChild(label);

        g.setAttribute('transform', `translate(${pos.x},${pos.y})`);
        vehiclesLayer.appendChild(g);

        const numWaypoints = route.waypoints.length;
        const currentWpIdx = getWaypointIndexForProgress(prog, numWaypoints);

        vehiclePositions[vid] = {
            routeId: route.id,
            progress: prog,
            speed: 0.00008 + Math.random() * 0.00008,
            delivered: ship.status === 'delivered',
            direction: 1,
            g: g,
            trail: trail,
            ring: ring,
            dot: dot,
            label: label,
            currentWaypointIdx: currentWpIdx,
            lastWaypointIdx: currentWpIdx
        };
    });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  UPDATE VEHICLES (with universal waypoint tracking)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function updateVehicles(delta) {
    const all = getAllShipments();
    let needsDetailsRefresh = false;

    for (const [vid, state] of Object.entries(vehiclePositions)) {
        const ship = all.find(s => s.id === vid);
        if (!ship) continue;

        let prog = state.progress;
        let dir = state.direction;

        prog += state.speed * delta * dir;

        if (prog >= 1) {
            prog = 1;
            dir = -1;
        } else if (prog <= 0) {
            prog = 0;
            dir = 1;
        }

        state.progress = prog;
        state.direction = dir;

        updateShipmentProgress(vid, prog);

        const route = ROUTES.find(r => r.id === state.routeId);
        if (!route || !route._pathEl) continue;

        const pos = getPointOnPath(route._pathEl, prog);
        if (state.g) {
            state.g.setAttribute('transform', `translate(${pos.x},${pos.y})`);

            if (state.trail) {
                const behind = Math.max(0, prog - 0.05 * dir);
                const ptBehind = getPointOnPath(route._pathEl, behind);
                state.trail.setAttribute('d', `M ${ptBehind.x} ${ptBehind.y} L ${pos.x} ${pos.y}`);
            }

            if (state.ring) {
                const scale = 1 + 0.15 * Math.sin(performance.now() / 600 + parseInt(vid.slice(-2)));
                state.ring.setAttribute('r', 16 * scale);
                state.ring.setAttribute('opacity', 0.15 + 0.12 * Math.sin(performance.now() / 400 + parseInt(vid.slice(-2))));
            }

            if (state.label) {
                if (ship.status === 'in-transit' || ship.status === 'pending') {
                    state.label.textContent = ship.id + ' 🔄';
                    state.label.setAttribute('class', 'vehicle-label current-label');
                } else {
                    state.label.textContent = ship.id;
                    state.label.setAttribute('class', 'vehicle-label');
                }
            }
        }

        const numWaypoints = route.waypoints.length;
        const currentWpIdx = getWaypointIndexForProgress(prog, numWaypoints);
        
        if (currentWpIdx !== state.lastWaypointIdx) {
            state.lastWaypointIdx = currentWpIdx;
            if (vid === activeShipmentId) {
                needsDetailsRefresh = true;
            }
            updateWaypointDots(route.id, currentWpIdx);
        }
    }

    if (needsDetailsRefresh) {
        renderDetails(activeShipmentId);
    }
}

function updateWaypointDots(routeId, currentWpIdx) {
    const route = ROUTES.find(r => r.id === routeId);
    if (!route) return;
    
    const waypointGroups = document.querySelectorAll(`.waypoint-group[data-route-id="${routeId}"]`);
    waypointGroups.forEach((g, idx) => {
        const circle = g.querySelector('circle');
        if (!circle) return;
        
        circle.classList.remove('completed', 'current', 'pending');
        
        if (idx < currentWpIdx) {
            circle.classList.add('completed');
        } else if (idx === currentWpIdx) {
            circle.classList.add('current');
        } else {
            circle.classList.add('pending');
        }
    });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  CRUD OPERATIONS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function addShipment(shipmentData) {
    const { id, routeId, status, progress, details } = shipmentData;
    const route = ROUTES.find(r => r.id === routeId);
    if (!route) return false;

    const all = getAllShipments();
    if (all.find(s => s.id === id)) return false;

    route.shipments.push({ id, status, progress, details });
    refreshAll();
    return true;
}

function updateShipment(id, updates) {
    for (const route of ROUTES) {
        const idx = route.shipments.findIndex(s => s.id === id);
        if (idx !== -1) {
            if (updates.status) route.shipments[idx].status = updates.status;
            if (updates.progress !== undefined) route.shipments[idx].progress = updates.progress;
            if (updates.details) {
                route.shipments[idx].details = { ...route.shipments[idx].details, ...updates.details };
            }
            if (updates.routeId && updates.routeId !== route.id) {
                const newRoute = ROUTES.find(r => r.id === updates.routeId);
                if (newRoute) {
                    const moved = route.shipments.splice(idx, 1)[0];
                    newRoute.shipments.push(moved);
                }
            }
            refreshAll();
            return true;
        }
    }
    return false;
}

function deleteShipment(id) {
    for (const route of ROUTES) {
        const idx = route.shipments.findIndex(s => s.id === id);
        if (idx !== -1) {
            route.shipments.splice(idx, 1);
            refreshAll();
            return true;
        }
    }
    return false;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  UI REFRESH
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function refreshAll() {
    renderMap();
    renderSidebar();
    populateRouteDropdown();
    if (activeShipmentId) {
        const ship = getShipmentById(activeShipmentId);
        if (ship) {
            renderDetails(activeShipmentId);
            const route = ROUTES.find(r => r.id === ship.routeId);
            if (route) {
                const numWaypoints = route.waypoints.length;
                const wpIdx = getWaypointIndexForProgress(ship.progress, numWaypoints);
                updateWaypointDots(route.id, wpIdx);
            }
        } else closeDetails();
    }
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  RENDER SIDEBAR
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function renderSidebar() {
    const list = document.getElementById('shipmentList');
    const totalEl = document.getElementById('totalShipments');
    const inTransitEl = document.getElementById('inTransitCount');
    const pendingEl = document.getElementById('pendingCount');

    const all = getAllShipments();
    totalEl.textContent = all.length;
    const inTransit = all.filter(s => s.status === 'in-transit').length;
    const pending = all.filter(s => s.status === 'pending' || s.status === 'delayed').length;
    inTransitEl.textContent = inTransit;
    pendingEl.textContent = pending;

    list.innerHTML = '';
    all.forEach(ship => {
        const div = document.createElement('div');
        div.className = `shipment-item${activeShipmentId === ship.id ? ' active' : ''}`;
        div.dataset.shipmentId = ship.id;

        const dotColor = ship.routeColor || '#5b9aff';
        const isActive = ship.status === 'in-transit';

        div.innerHTML = `
            <span class="dot ${isActive ? 'pulse' : ''}" style="background:${dotColor};color:${dotColor};"></span>
            <div class="info">
                <div class="id">${ship.id}</div>
                <div class="route-name">${ship.routeName || 'Unknown'}</div>
                <div class="driver-name">👤 ${ship.details?.driver || 'N/A'}</div>
            </div>
            <div class="progress-wrap">
                <span class="pct">${Math.round(ship.progress * 100)}%</span>
                <div class="bar"><div class="fill" style="width:${ship.progress * 100}%;background:${dotColor};"></div></div>
            </div>
            <span class="status-badge ${ship.status}">${statusLabel(ship.status)}</span>
            <div class="item-actions">
                <button class="edit-btn" title="Edit Shipment">✎</button>
                <button class="delete-btn" title="Delete Shipment">✕</button>
            </div>
        `;

        div.addEventListener('click', (e) => {
            if (e.target.closest('.item-actions')) return;
            activeShipmentId = ship.id;
            renderSidebar();
            renderDetails(ship.id);
            highlightRoute(ship.routeId);
            zoomToRoute(ship.routeId);
            const route = ROUTES.find(r => r.id === ship.routeId);
            if (route) {
                const numWaypoints = route.waypoints.length;
                const wpIdx = getWaypointIndexForProgress(ship.progress, numWaypoints);
                updateWaypointDots(route.id, wpIdx);
            }
        });

        const editBtn = div.querySelector('.edit-btn');
        editBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openEditForm(ship.id);
        });

        const deleteBtn = div.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openDeleteModal(ship.id);
        });

        list.appendChild(div);
    });

    if (activeShipmentId) {
        const ship = getShipmentById(activeShipmentId);
        if (ship) renderDetails(activeShipmentId);
        else closeDetails();
    }
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  DETAILS PANE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function renderDetails(shipmentId) {
    const ship = getShipmentById(shipmentId);
    if (!ship) return;

    const route = ROUTES.find(r => r.id === ship.routeId);
    if (!route) return;

    const pane = document.getElementById('detailsPane');
    const listWrap = document.getElementById('shipmentListWrap');
    const formPane = document.getElementById('formPane');

    listWrap.classList.add('hidden');
    formPane.classList.remove('visible');
    pane.classList.add('visible');

    document.getElementById('detailId').textContent = ship.id;
    document.getElementById('detailRoute').textContent = route.name;

    const dot = document.getElementById('detailDot');
    dot.style.background = ship.routeColor || '#5b9aff';
    document.getElementById('detailStatusText').textContent = statusLabel(ship.status);

    const pct = Math.round(ship.progress * 100);
    const fill = document.getElementById('detailProgressFill');
    fill.style.width = pct + '%';
    fill.style.background = ship.routeColor || '#5b9aff';
    document.getElementById('detailProgressPct').textContent = pct + '%';

    const details = ship.details || { origin: 'Hub', destination: 'Unknown', driver: 'N/A', vehicle: 'N/A', eta: 'N/A' };
    document.getElementById('detailOrigin').textContent = details.origin || 'Hub';
    document.getElementById('detailDestination').textContent = details.destination || 'Unknown';
    document.getElementById('detailDriver').textContent = details.driver || 'N/A';
    document.getElementById('detailVehicle').textContent = details.vehicle || 'N/A';
    document.getElementById('detailEta').textContent = details.eta || 'N/A';

    // ─── TIMELINE ───
    const timelineContainer = document.getElementById('detailTimeline');
    timelineContainer.innerHTML = '';
    const waypoints = route.waypoints;
    const totalWp = waypoints.length;
    const currentIdx = getWaypointIndexForProgress(ship.progress, totalWp);

    waypoints.forEach((wp, idx) => {
        const item = document.createElement('div');
        let statusClass = 'pending';
        let statusText = 'Pending';
        
        if (idx < currentIdx) {
            statusClass = 'completed';
            statusText = 'Completed ✅';
        } else if (idx === currentIdx) {
            statusClass = 'current';
            if (idx === 0) {
                statusText = '🏠 In Hub';
            } else if (idx === totalWp - 1) {
                statusText = '🏁 Reached';
            } else {
                statusText = '📍 Current';
            }
        }
        
        item.className = `timeline-item ${statusClass}`;
        item.innerHTML = `
            <span class="tl-dot"></span>
            <span class="tl-label">${wp.label}</span>
            <span class="tl-status">${statusText}</span>
        `;
        timelineContainer.appendChild(item);
    });
}

function closeDetails() {
    const pane = document.getElementById('detailsPane');
    const listWrap = document.getElementById('shipmentListWrap');
    pane.classList.remove('visible');
    listWrap.classList.remove('hidden');
    activeShipmentId = null;
    renderSidebar();
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  FORM — ADD / EDIT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function populateRouteDropdown() {
    const select = document.getElementById('formRoute');
    select.innerHTML = '';
    ROUTES.forEach(r => {
        const opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = r.name;
        select.appendChild(opt);
    });
}

function openAddForm() {
    const formPane = document.getElementById('formPane');
    const listWrap = document.getElementById('shipmentListWrap');
    const detailsPane = document.getElementById('detailsPane');

    listWrap.classList.add('hidden');
    detailsPane.classList.remove('visible');
    formPane.classList.add('visible');

    document.getElementById('formTitle').textContent = 'Add New Shipment';
    document.getElementById('formSubmitBtn').textContent = 'Add Shipment';
    document.getElementById('formEditId').value = '';

    document.getElementById('shipmentForm').reset();
    document.getElementById('formProgress').value = 0;
    document.getElementById('formProgressLabel').textContent = '0%';
    document.getElementById('formShipmentId').value = '';
    document.getElementById('formShipmentId').disabled = false;

    const all = getAllShipments();
    const maxNum = all.reduce((max, s) => {
        const num = parseInt(s.id.replace('SHP-', ''));
        return num > max ? num : max;
    }, 0);
    document.getElementById('formShipmentId').value = `SHP-${String(maxNum + 1).padStart(3, '0')}`;

    populateRouteDropdown();
    document.getElementById('formStatus').value = 'pending';
}

function openEditForm(shipmentId) {
    const ship = getShipmentById(shipmentId);
    if (!ship) return;

    const formPane = document.getElementById('formPane');
    const listWrap = document.getElementById('shipmentListWrap');
    const detailsPane = document.getElementById('detailsPane');

    listWrap.classList.add('hidden');
    detailsPane.classList.remove('visible');
    formPane.classList.add('visible');

    document.getElementById('formTitle').textContent = 'Edit Shipment';
    document.getElementById('formSubmitBtn').textContent = 'Update Shipment';
    document.getElementById('formEditId').value = shipmentId;
    document.getElementById('formShipmentId').value = ship.id;
    document.getElementById('formShipmentId').disabled = true;

    populateRouteDropdown();
    document.getElementById('formRoute').value = ship.routeId;
    document.getElementById('formStatus').value = ship.status;
    document.getElementById('formProgress').value = Math.round(ship.progress * 100);
    document.getElementById('formProgressLabel').textContent = Math.round(ship.progress * 100) + '%';

    const details = ship.details || { origin: '', destination: '', driver: '', vehicle: '', eta: '' };
    document.getElementById('formDriver').value = details.driver || '';
    document.getElementById('formOrigin').value = details.origin || '';
    document.getElementById('formDestination').value = details.destination || '';
    document.getElementById('formVehicle').value = details.vehicle || '';
    document.getElementById('formEta').value = details.eta || '';
}

function closeForm() {
    const formPane = document.getElementById('formPane');
    const listWrap = document.getElementById('shipmentListWrap');
    formPane.classList.remove('visible');
    listWrap.classList.remove('hidden');
}

document.getElementById('shipmentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const editId = document.getElementById('formEditId').value;
    const shipmentId = document.getElementById('formShipmentId').value.trim();
    const routeId = document.getElementById('formRoute').value;
    const status = document.getElementById('formStatus').value;
    const progress = parseInt(document.getElementById('formProgress').value) / 100;
    const driver = document.getElementById('formDriver').value.trim();
    const origin = document.getElementById('formOrigin').value.trim();
    const destination = document.getElementById('formDestination').value.trim();
    const vehicle = document.getElementById('formVehicle').value.trim();
    const eta = document.getElementById('formEta').value.trim();

    if (!shipmentId || !routeId || !driver || !origin || !destination || !vehicle || !eta) {
        alert('Please fill in all fields.');
        return;
    }

    const details = { origin, destination, driver, vehicle, eta };

    if (editId) {
        const success = updateShipment(editId, { routeId, status, progress, details });
        if (success) {
            closeForm();
            renderSidebar();
            if (activeShipmentId === editId) renderDetails(editId);
        } else {
            alert('Failed to update shipment.');
        }
    } else {
        const success = addShipment({ id: shipmentId, routeId, status, progress, details });
        if (success) {
            closeForm();
            renderSidebar();
        } else {
            alert('A shipment with this ID already exists. Please use a unique ID.');
        }
    }
});

document.getElementById('formCancelBtn').addEventListener('click', closeForm);
document.getElementById('closeForm').addEventListener('click', closeForm);

document.getElementById('formProgress').addEventListener('input', function() {
    document.getElementById('formProgressLabel').textContent = this.value + '%';
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  DELETE MODAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function openDeleteModal(shipmentId) {
    deleteTargetId = shipmentId;
    const ship = getShipmentById(shipmentId);
    if (ship) document.getElementById('deleteShipmentId').textContent = ship.id;
    document.getElementById('deleteModal').classList.add('visible');
}

document.getElementById('confirmDelete').addEventListener('click', function() {
    if (deleteTargetId) {
        deleteShipment(deleteTargetId);
        deleteTargetId = null;
        document.getElementById('deleteModal').classList.remove('visible');
        if (activeShipmentId) {
            const stillExists = getShipmentById(activeShipmentId);
            if (!stillExists) closeDetails();
        }
        renderSidebar();
    }
});

document.getElementById('cancelDelete').addEventListener('click', function() {
    deleteTargetId = null;
    document.getElementById('deleteModal').classList.remove('visible');
});

document.getElementById('deleteModal').addEventListener('click', function(e) {
    if (e.target === this) {
        deleteTargetId = null;
        this.classList.remove('visible');
    }
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  TOGGLE ADD BUTTON
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
document.getElementById('toggleAddBtn').addEventListener('click', function() {
    const formPane = document.getElementById('formPane');
    if (formPane.classList.contains('visible')) {
        closeForm();
        return;
    }
    openAddForm();
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  ZOOM CONTROLS (Manual)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
document.getElementById('zoomInBtn').addEventListener('click', zoomIn);
document.getElementById('zoomOutBtn').addEventListener('click', zoomOut);
document.getElementById('zoomResetBtn').addEventListener('click', resetZoom);
document.getElementById('resetZoomBtn').addEventListener('click', resetZoom);
document.getElementById('resetZoomBtnOverlay').addEventListener('click', resetZoom);

// ─── Keyboard shortcuts ───
document.addEventListener('keydown', function(e) {
    // Ctrl+Plus or standalone + for zoom in
    if (e.key === '+' || (e.ctrlKey && e.key === '=')) {
        e.preventDefault();
        zoomIn();
    }
    // Ctrl+Minus or standalone - for zoom out
    if (e.key === '-' || (e.ctrlKey && e.key === '-')) {
        e.preventDefault();
        zoomOut();
    }
    // Ctrl+0 for reset
    if (e.ctrlKey && e.key === '0') {
        e.preventDefault();
        resetZoom();
    }
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  HIGHLIGHT ROUTE (SVG)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function highlightRoute(routeId) {
    for (const [id, path] of Object.entries(routePaths)) {
        if (id === routeId) {
            path.setAttribute('stroke-width', '6');
            path.setAttribute('opacity', '1');
        } else {
            path.setAttribute('stroke-width', '2');
            path.setAttribute('opacity', '0.15');
        }
    }
    clearTimeout(window._highlightTimeout);
    window._highlightTimeout = setTimeout(() => {
        for (const path of Object.values(routePaths)) {
            path.setAttribute('stroke-width', '4');
            path.setAttribute('opacity', '0.7');
        }
    }, 4000);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  ANIMATION LOOP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
let lastTime = 0;

function animateVehicles(time) {
    const delta = lastTime ? Math.min((time - lastTime) / 16, 3) : 1;
    lastTime = time;
    updateVehicles(delta);
    requestAnimationFrame(animateVehicles);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  CLOCK
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function updateClock() {
    document.getElementById('clockDisplay').textContent = formatTime(new Date());
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  SIMULATE STATUS UPDATES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function simulateUpdates() {
    const all = getAllShipments();
    const eligible = all.filter(s => s.status !== 'delivered');
    if (eligible.length === 0) return;
    const ship = eligible[Math.floor(Math.random() * eligible.length)];
    if (!ship) return;

    const statuses = ['in-transit', 'delayed', 'pending'];
    const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
    if (newStatus !== ship.status) {
        ship.status = newStatus;
        for (const route of ROUTES) {
            const idx = route.shipments.findIndex(s => s.id === ship.id);
            if (idx !== -1) {
                route.shipments[idx].status = newStatus;
                break;
            }
        }
        renderSidebar();
        if (activeShipmentId === ship.id) renderDetails(ship.id);
    }
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  INIT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function init() {
    renderMap();
    renderSidebar();

    document.getElementById('closeDetails').addEventListener('click', closeDetails);

    updateClock();
    setInterval(updateClock, 1000);

    requestAnimationFrame(animateVehicles);

    setInterval(simulateUpdates, 5000 + Math.random() * 5000);

    console.log('🚚 RouteSense with manual zoom controls');
    console.log('🔍 Use + and - buttons or keyboard shortcuts (Ctrl+Plus / Ctrl+Minus)');
}

document.addEventListener('DOMContentLoaded', init);