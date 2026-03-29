/* ============================================================
   GRIDMIND — Dashboard Engine
   Ikeja Electric PLC | Energy Analytics Platform
   ============================================================ */

// ===== CONFIG =====
const WINE = '#E85D04';
const WINE_DARK = '#0A2463';
const WINE_FADE = 'rgba(232,93,4,0.12)';
const GRAY = '#D9CDD0';

Chart.defaults.font.family = "'DM Sans', sans-serif";
Chart.defaults.color = '#7A6065';
Chart.defaults.borderColor = 'rgba(217,205,208,0.4)';

// ===== LIVE DATA SIMULATION =====
function randomBetween(min, max) {
  return +(min + Math.random() * (max - min)).toFixed(1);
}

function generateHourly(base, variance, count) {
  return Array.from({ length: count }, () => randomBetween(base - variance, base + variance));
}

function updateDateTime() {
  const now = new Date();
  document.getElementById('lastUpdate').textContent =
    now.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  document.getElementById('pageDate').textContent =
    now.toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) +
    ' — ' + now.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' });
}

function updateKPIs() {
  const load = randomBetween(480, 620);
  const feeders = Math.floor(randomBetween(68, 73));
  const revenue = randomBetween(820, 940);
  const loss = randomBetween(17.2, 20.4);
  const outages = Math.floor(randomBetween(18, 26));

  document.getElementById('kpiLoad').textContent = load;
  document.getElementById('kpiFeeders').textContent = feeders;
  document.getElementById('kpiRevenue').textContent = revenue;
  document.getElementById('kpiLoss').textContent = loss + '%';
  document.getElementById('kpiOutages').textContent = outages;
  document.getElementById('gaugeVal').textContent = loss + '%';

  animateSpark('sparkLoad', generateHourly(550, 60, 20), WINE);
  animateSpark('sparkFeeders', generateHourly(70, 4, 20), '#8B1A2E');
  animateSpark('sparkRevenue', generateHourly(880, 50, 20), '#A0212F');
  animateSpark('sparkLoss', generateHourly(18.5, 1.2, 20), '#6B1422');
  animateSpark('sparkOutages', generateHourly(21, 4, 20), '#051540');
}

function animateSpark(id, data, color) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.height = 28;
  canvas.style.width = '100%';
  canvas.style.height = '28px';
  el.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  canvas.width = el.offsetWidth || 160;

  const min = Math.min(...data), max = Math.max(...data);
  const w = canvas.width, h = 28;
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * w,
    y: h - ((v - min) / (max - min + 0.001)) * (h - 2) - 1
  }));

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, color + '80');
  grad.addColorStop(1, color + '00');

  ctx.beginPath();
  ctx.moveTo(pts[0].x, h);
  pts.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.lineTo(pts[pts.length - 1].x, h);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

// ===== CHARTS =====
let charts = {};

function buildChart(id, config) {
  const el = document.getElementById(id);
  if (!el) return null;
  if (charts[id]) { charts[id].destroy(); }
  charts[id] = new Chart(el.getContext('2d'), config);
  return charts[id];
}

// Hours labels
const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);
const hours12 = ['12A','1A','2A','3A','4A','5A','6A','7A','8A','9A','10A','11A',
                  '12P','1P','2P','3P','4P','5P','6P','7P','8P','9P','10P','11P'];
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

// ===== OVERVIEW CHARTS =====
function buildLoadChart() {
  const actual = generateHourly(530, 100, 24).map((v, i) => {
    if (i < 6) return v * 0.65;
    if (i < 9) return v * 0.85;
    if (i < 18) return v;
    if (i < 22) return v * 0.90;
    return v * 0.70;
  });
  const forecast = actual.map(v => +(v * randomBetween(0.97, 1.03)).toFixed(1));

  buildChart('loadChart', {
    type: 'line',
    data: {
      labels: hours,
      datasets: [
        {
          label: 'Actual (MW)',
          data: actual,
          borderColor: WINE,
          backgroundColor: WINE_FADE,
          fill: true,
          tension: 0.4,
          borderWidth: 2.5,
          pointRadius: 0,
          pointHoverRadius: 5,
        },
        {
          label: 'Forecast (MW)',
          data: forecast,
          borderColor: 'rgba(139,26,46,0.35)',
          borderDash: [5, 4],
          fill: false,
          tension: 0.4,
          borderWidth: 1.5,
          pointRadius: 0,
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false }, tooltip: { mode: 'index' } },
      scales: {
        x: { grid: { display: false }, ticks: { maxTicksLimit: 8, font: { size: 9 } } },
        y: { grid: { color: 'rgba(217,205,208,0.3)' }, ticks: { font: { size: 9 } } }
      }
    }
  });
}

function buildDistrictChart() {
  const districts = ['Ikeja', 'Oshodi', 'Apapa', 'Lekki', 'Ikorodu', 'Badagry'];
  const vals = districts.map(() => randomBetween(60, 150));
  buildChart('districtChart', {
    type: 'doughnut',
    data: {
      labels: districts,
      datasets: [{
        data: vals,
        backgroundColor: ['#051540','#0A2463','#1A3A8F','#E85D04','#FF8C42','#FFC09F'],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 9 }, padding: 8 } }
      },
      cutout: '60%'
    }
  });
}

function buildRevenueDonut() {
  const segments = ['Residential','Commercial','Industrial','Street Light'];
  const vals = [42, 31, 20, 7];
  const colors = ['#051540','#0A2463','#E85D04','#FF8C42'];

  buildChart('revenueDonut', {
    type: 'doughnut',
    data: {
      labels: segments,
      datasets: [{ data: vals, backgroundColor: colors, borderWidth: 0, hoverOffset: 4 }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      cutout: '68%'
    }
  });

  const legendEl = document.getElementById('donutLegend');
  if (legendEl) {
    legendEl.innerHTML = segments.map((s, i) => `
      <div class="donut-legend-item">
        <div style="display:flex;align-items:center;gap:6px">
          <span class="donut-legend-dot" style="background:${colors[i]}"></span>${s}
        </div>
        <strong style="color:var(--wine-dark)">${vals[i]}%</strong>
      </div>
    `).join('');
  }
}

function buildAtccGauge() {
  const value = randomBetween(17.2, 20.4);
  buildChart('atccGauge', {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [value, 40 - value],
        backgroundColor: [WINE, 'rgba(217,205,208,0.25)'],
        borderWidth: 0,
      }]
    },
    options: {
      responsive: true,
      circumference: 270,
      rotation: -135,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      cutout: '72%'
    }
  });
}

// ===== OUTAGE TABLE =====
const outageData = [
  ['Ogba FDR-1', 'Ikeja', 'Feeder Trip', '2h 14m', 'critical'],
  ['Apapa Main', 'Apapa', 'Equipment Fault', '47m', 'major'],
  ['Lekki Phase1', 'Lekki', 'Cable Fault', '1h 32m', 'critical'],
  ['Oshodi FDR-3', 'Oshodi', 'Overload', '23m', 'major'],
  ['Ikorodu Sub-A', 'Ikorodu', 'Planned', '3h 05m', 'minor'],
  ['Ijora 11kV', 'Apapa', 'Vandalism', '5h 21m', 'critical'],
];

function buildOutageTable() {
  const tbody = document.getElementById('outageBody');
  if (!tbody) return;
  tbody.innerHTML = outageData.map(([feeder, district, type, dur, status]) => `
    <tr>
      <td>${feeder}</td>
      <td>${district}</td>
      <td>${type}</td>
      <td style="font-family:var(--font-mono)">${dur}</td>
      <td><span class="status-pill pill-${status}">${status.toUpperCase()}</span></td>
    </tr>
  `).join('');
}

// ===== GRID LOAD SECTION =====
function buildHeatmap() {
  const grid = document.getElementById('heatmapGrid');
  const labels = document.getElementById('heatmapLabels');
  if (!grid) return;
  grid.innerHTML = '';

  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  days.forEach(() => {
    hours.forEach((_, hi) => {
      const val = randomBetween(0.3, 1.0);
      const cell = document.createElement('div');
      cell.className = 'heatmap-cell';
      const intensity = Math.round(val * 100);
      cell.style.background = `rgba(139,26,46,${val})`;
      cell.title = `${hours[hi]}: ${Math.round(val * 600)}MW`;
      grid.appendChild(cell);
    });
  });

  if (labels) {
    labels.innerHTML = ['00:00','04:00','08:00','12:00','16:00','20:00','23:00']
      .map(h => `<span>${h}</span>`).join('');
  }
}

function buildPeakChart() {
  buildChart('peakChart', {
    type: 'bar',
    data: {
      labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets: [
        {
          label: 'Peak (MW)',
          data: generateHourly(620, 50, 7),
          backgroundColor: WINE,
          borderRadius: 4,
        },
        {
          label: 'Off-Peak (MW)',
          data: generateHourly(340, 40, 7),
          backgroundColor: 'rgba(139,26,46,0.25)',
          borderRadius: 4,
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { font: { size: 9 } } } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 9 } } },
        y: { grid: { color: 'rgba(217,205,208,0.3)' }, ticks: { font: { size: 9 } } }
      }
    }
  });
}

function buildSubstationChart() {
  const stations = ['Ikeja West','Ojota','Ogba','Onikan','Apapa','Lekki','Ikorodu','Oshodi','Badagry','Ijora'];
  const vals = stations.map(() => randomBetween(40, 160));
  buildChart('substationChart', {
    type: 'bar',
    data: {
      labels: stations,
      datasets: [{
        label: 'Load (MW)',
        data: vals,
        backgroundColor: vals.map(v =>
          v > 130 ? '#E85D04' : v > 90 ? '#0A2463' : 'rgba(10,36,99,0.35)'
        ),
        borderRadius: 5,
      }]
    },
    options: {
      responsive: true,
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(217,205,208,0.3)' }, ticks: { font: { size: 9 } } },
        y: { grid: { display: false }, ticks: { font: { size: 9 } } }
      }
    }
  });
}

// ===== OUTAGE SECTION =====
function buildFaultChart() {
  const feeders = ['Ogba FDR-1','Lekki Ph1','Apapa Main','Ijora 11kV','Oshodi FDR-3','Ikorodu Sub-A','Ikeja West','Ojota FDR'];
  buildChart('faultChart', {
    type: 'bar',
    data: {
      labels: feeders,
      datasets: [{
        label: 'Fault Events (30d)',
        data: feeders.map(() => Math.floor(randomBetween(2, 24))),
        backgroundColor: WINE,
        borderRadius: 4,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 9 } } },
        y: { grid: { color: 'rgba(217,205,208,0.3)' }, ticks: { font: { size: 9 } } }
      }
    }
  });
}

function buildCauseChart() {
  buildChart('causeChart', {
    type: 'pie',
    data: {
      labels: ['Equipment Fault','Cable Fault','Overload','Vandalism','Planned','Weather'],
      datasets: [{
        data: [28, 24, 18, 12, 10, 8],
        backgroundColor: ['#051540','#0A2463','#1A3A8F','#E85D04','#FF8C42','#FFD0A8'],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom', labels: { font: { size: 9 }, padding: 6 } } }
    }
  });
}

function buildIncidentLog() {
  const incidents = [
    ['IE-2026-1042','Ogba FDR-1','Ikeja','Feeder Trip','08:21','1,240','CRITICAL'],
    ['IE-2026-1041','Lekki Phase1','Lekki','Cable Fault','07:04','980','CRITICAL'],
    ['IE-2026-1040','Ijora 11kV','Apapa','Vandalism','03:15','1,650','CRITICAL'],
    ['IE-2026-1039','Apapa Main','Apapa','Equipment Fault','09:38','740','MAJOR'],
    ['IE-2026-1038','Oshodi FDR-3','Oshodi','Overload','10:12','520','MAJOR'],
    ['IE-2026-1037','Ikorodu Sub-A','Ikorodu','Planned','06:00','310','MINOR'],
    ['IE-2026-1036','Ikeja West','Ikeja','Weather','05:45','890','RESTORED'],
  ];
  const tbody = document.getElementById('incidentBody');
  if (!tbody) return;
  tbody.innerHTML = incidents.map(([id, feeder, district, cause, start, kva, status]) => `
    <tr>
      <td style="font-family:var(--font-mono);color:var(--wine)">${id}</td>
      <td>${feeder}</td>
      <td>${district}</td>
      <td>${cause}</td>
      <td style="font-family:var(--font-mono)">${start}</td>
      <td style="font-family:var(--font-mono)">${kva}</td>
      <td><span class="status-pill pill-${status.toLowerCase()}">${status}</span></td>
    </tr>
  `).join('');
}

// ===== REVENUE SECTION =====
function buildRevTrendChart() {
  const vals = months.map((_, i) => randomBetween(3.8 + i * 0.15, 4.2 + i * 0.15));
  buildChart('revTrendChart', {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: '₦ Billion',
        data: vals,
        borderColor: WINE,
        backgroundColor: WINE_FADE,
        fill: true,
        tension: 0.4,
        borderWidth: 2.5,
        pointRadius: 4,
        pointBackgroundColor: WINE,
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 9 } } },
        y: { grid: { color: 'rgba(217,205,208,0.3)' }, ticks: { font: { size: 9 }, callback: v => '₦' + v + 'B' } }
      }
    }
  });
}

function buildSegmentChart() {
  const segments = ['Residential','Commercial','Industrial','Streetlight'];
  buildChart('segmentChart', {
    type: 'bar',
    data: {
      labels: segments,
      datasets: [{
        label: '₦ Million',
        data: [342, 281, 196, 62],
        backgroundColor: ['#051540','#0A2463','#1A3A8F','#E85D04'],
        borderRadius: 6,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 9 } } },
        y: { grid: { color: 'rgba(217,205,208,0.3)' }, ticks: { font: { size: 9 } } }
      }
    }
  });
}

function buildCollectionChart() {
  const districts = ['Ikeja','Lekki','Apapa','Oshodi','Ikorodu','Badagry'];
  const vals = districts.map(() => randomBetween(65, 92));
  buildChart('collectionChart', {
    type: 'bar',
    data: {
      labels: districts,
      datasets: [
        {
          label: 'Collection Rate (%)',
          data: vals,
          backgroundColor: vals.map(v => v >= 80 ? WINE : 'rgba(10,36,99,0.35)'),
          borderRadius: 5,
        },
        {
          label: 'Target (80%)',
          data: Array(6).fill(80),
          type: 'line',
          borderColor: '#051540',
          borderDash: [5, 4],
          borderWidth: 1.5,
          pointRadius: 0,
          fill: false,
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { font: { size: 9 } } } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 9 } } },
        y: { min: 50, max: 100, grid: { color: 'rgba(217,205,208,0.3)' }, ticks: { font: { size: 9 }, callback: v => v + '%' } }
      }
    }
  });
}

// ===== ATCC SECTION =====
function buildAtccTrendChart() {
  const vals = months.map((_, i) => +(21 - i * 0.25 + randomBetween(-0.5, 0.5)).toFixed(2));
  const target = Array(12).fill(15);
  buildChart('atccTrendChart', {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        {
          label: 'ATC&C Loss (%)',
          data: vals,
          borderColor: WINE,
          backgroundColor: WINE_FADE,
          fill: true,
          tension: 0.4,
          borderWidth: 2.5,
          pointRadius: 4,
          pointBackgroundColor: WINE,
        },
        {
          label: 'NERC Target (15%)',
          data: target,
          borderColor: '#22c55e',
          borderDash: [5, 4],
          borderWidth: 1.5,
          fill: false,
          pointRadius: 0,
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { font: { size: 9 } } } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 9 } } },
        y: { grid: { color: 'rgba(217,205,208,0.3)' }, ticks: { font: { size: 9 }, callback: v => v + '%' } }
      }
    }
  });
}

function buildLossComponentChart() {
  buildChart('lossComponentChart', {
    type: 'doughnut',
    data: {
      labels: ['Technical','Commercial','Collection'],
      datasets: [{
        data: [7.4, 6.8, 4.4],
        backgroundColor: ['#0A2463','#E85D04','#FF8C42'],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom', labels: { font: { size: 9 }, padding: 8 } } },
      cutout: '60%'
    }
  });
}

function buildDistrictLossChart() {
  const districts = ['Ikeja','Lekki','Apapa','Oshodi','Ikorodu','Badagry'];
  const vals = districts.map(() => randomBetween(12, 28));
  const target = Array(6).fill(15);
  buildChart('districtLossChart', {
    type: 'bar',
    data: {
      labels: districts,
      datasets: [
        {
          label: 'ATC&C Loss (%)',
          data: vals,
          backgroundColor: vals.map(v => v > 20 ? WINE : v > 15 ? '#0A2463' : 'rgba(10,36,99,0.3)'),
          borderRadius: 5,
        },
        {
          label: 'Target (15%)',
          data: target,
          type: 'line',
          borderColor: '#22c55e',
          borderDash: [5, 4],
          borderWidth: 1.5,
          pointRadius: 0,
          fill: false,
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { font: { size: 9 } } } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 9 } } },
        y: { grid: { color: 'rgba(217,205,208,0.3)' }, ticks: { font: { size: 9 }, callback: v => v + '%' } }
      }
    }
  });
}

// ===== NAVIGATION =====
const pageTitles = {
  overview: 'OPERATIONAL OVERVIEW',
  grid:     'GRID LOAD & DEMAND',
  outage:   'OUTAGE DETECTION & FAULT MAP',
  revenue:  'REVENUE & BILLING ANALYTICS',
  atcc:     'ATC&C LOSS INTELLIGENCE',
};

function initNav() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      const section = item.dataset.section;

      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
      document.getElementById('section-' + section).classList.add('active');

      document.getElementById('pageTitle').textContent = pageTitles[section] || section.toUpperCase();

      // Build section charts on demand
      if (section === 'grid') {
        buildHeatmap();
        buildPeakChart();
        buildSubstationChart();
      } else if (section === 'outage') {
        buildFaultChart();
        buildCauseChart();
        buildIncidentLog();
      } else if (section === 'revenue') {
        buildRevTrendChart();
        buildSegmentChart();
        buildCollectionChart();
      } else if (section === 'atcc') {
        buildAtccTrendChart();
        buildLossComponentChart();
        buildDistrictLossChart();
      }
    });
  });

  document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      buildLoadChart();
      updateKPIs();
    });
  });
}

// ===== INIT =====
function init() {
  updateDateTime();
  updateKPIs();
  buildLoadChart();
  buildDistrictChart();
  buildRevenueDonut();
  buildAtccGauge();
  buildOutageTable();
  initNav();

  // Live updates every 8 seconds
  setInterval(() => {
    updateDateTime();
    updateKPIs();
  }, 8000);

  // Refresh main chart every 30 seconds
  setInterval(buildLoadChart, 30000);
}

document.addEventListener('DOMContentLoaded', init);
