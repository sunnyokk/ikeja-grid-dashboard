# ⚡ GridMind — Ikeja Electric Intelligence Platform

A production-grade energy analytics and grid monitoring dashboard built for **Ikeja Electric PLC**, Nigeria's largest electricity distribution company.

![Dashboard Preview](https://img.shields.io/badge/Status-Live-brightgreen) ![License](https://img.shields.io/badge/License-MIT-blue) ![Built With](https://img.shields.io/badge/Built%20With-HTML%20%7C%20CSS%20%7C%20JavaScript-wine)

---

## 📊 Overview

**GridMind** is a real-time energy intelligence dashboard that provides operational visibility across four core domains:

| Module | Description |
|---|---|
| ⚡ Grid Load & Demand | 24-hour load curve, heatmap, substation ranking |
| 🔴 Outage Detection | Live fault map, incident log, cause analysis |
| 💰 Revenue & Billing | Monthly trends, collection efficiency, segment breakdown |
| 📉 ATC&C Loss | Technical, commercial, and collection loss tracking |

---

## 🚀 Features

- **Real-time KPI cards** with live data simulation and sparkline micro-charts
- **Interactive navigation** across five dashboard sections
- **Chart.js powered visualizations** — line charts, bar charts, doughnuts, gauges, heatmaps
- **Live incident log** with feeder-level fault tracking
- **District-level breakdowns** for Ikeja, Oshodi, Apapa, Lekki, Ikorodu, and Badagry
- **ATC&C trend analysis** vs NERC 15% target
- Auto-refreshing data every 8 seconds
- Fully responsive sidebar navigation

---

## 🎨 Design

- **Colors**: White + Burgundy/Wine (`#8B1A2E`, `#C41E3A`)
- **Typography**: Bebas Neue (display) + DM Sans (body) + JetBrains Mono (data)
- **Style**: Bold, modern, data-heavy utility control room aesthetic

---

## 📁 Project Structure

```
ikeja-grid-dashboard/
├── index.html       # Main dashboard shell + layout
├── style.css        # Full design system + component styles
├── dashboard.js     # Chart engine, data simulation, navigation
└── README.md        # Project documentation
```

---

## 🛠️ Getting Started

### Run locally

No build tools required. Simply open in your browser:

```bash
git clone https://github.com/YOUR_USERNAME/ikeja-grid-dashboard.git
cd ikeja-grid-dashboard
open index.html
```

Or use a simple local server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

### Deploy to GitHub Pages

1. Push to GitHub
2. Go to **Settings → Pages**
3. Set source to `main` branch, root folder
4. Your dashboard will be live at `https://YOUR_USERNAME.github.io/ikeja-grid-dashboard`

---

## 📡 Data Integration

Currently uses **simulated data** to demonstrate the full dashboard experience. To connect real data sources:

- Replace `generateHourly()` calls in `dashboard.js` with API fetch calls
- Suggested backends: **Node.js + PostgreSQL**, **Python FastAPI**, or **Power BI Embedded**
- SCADA integration possible via REST API or WebSocket stream

---

## 📌 Roadmap

- [ ] Backend API integration (REST + WebSocket)
- [ ] Geographic feeder map (Leaflet.js)
- [ ] Predictive load forecasting (ML model output)
- [ ] PDF export for operational reports
- [ ] Alert notification system
- [ ] Mobile-responsive layout

---

## 👤 Author

**Dr. Sunny Okonkwo**  
Head of Data Analytics, Ikeja Electric PLC  
Founder, Sunny Okonkwo Inc. | MSc IT Management, Concordia University St. Paul  

> *Building decision intelligence at the intersection of energy, data, and strategy.*

---

## 📄 License

MIT License — free to use, adapt, and build upon.
