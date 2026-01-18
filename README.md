# Solar Asset Observability – Performance Map

## Overview

This project is a web-based visualization system built as part of the **Software Engineering Internship Case Study: Solar Asset Observability** for **SuperPower**.

The application helps operators monitor the health of a solar plant by correlating **physical spatial layout** (where assets are located) with **time-series performance data** (how assets are performing over time). It enables users to view the overall plant performance and drill down into individual assets to identify underperformance.

---

## Problem Context

SuperPower is building an **Operating System for Energy**, where observability is a critical layer. Managing thousands of physical energy assets requires tools that present complex data in a clear and actionable manner.

A key challenge addressed in this project is the integration of:
- Physical asset geometry
- Time-based performance metrics
- Intuitive interaction for non-technical operators

---

## Features

### Spatial Rendering
- Solar assets are rendered as **SVG polygons** using geometry from `map_ICR17.js`
- Automatic scaling and fitting using a computed SVG `viewBox`
- Each polygon represents a unique asset in the plant

### Temporal Performance Visualization
- Performance Ratio (PR) data is loaded dynamically from `pr_ICR17.js`
- A **date slider and dropdown** allow navigation across available dates
- Visualization updates smoothly when the selected date changes

### Dynamic Styling
- Assets are color-coded based on their PR value
- A **red → green** color scale indicates low to high performance
- Missing or invalid data is handled gracefully

### Asset Details
- Hovering over an asset displays:
  - Asset ID
  - Exact PR value for the selected date
- A side panel provides focused inspection of asset performance

### Insights Panel (Bonus)
- An **Insights panel** highlights assets with significant performance drops over recent days
- Demonstrates how AI or heuristic-driven insights can be integrated into an observability dashboard

---

## Data Handling

### Input Data
- **`map_ICR17.js`**  
  Defines asset geometry using polygon coordinates
- **`pr_ICR17.js`**  
  Provides time-series performance data in the format:  
  `pr_data[date][asset_id] = value`

### Parsing Strategy
- Dates and asset IDs are parsed dynamically
- The system is not hard-coded to a fixed date range
- New datasets can be added without modifying the UI

---

## Architecture & Design Decisions

- **React + Vite** for modular and performant frontend development
- **SVG-based rendering** for precise spatial visualization
- Clear separation of concerns:
  - Data loading and parsing
  - Visualization logic
  - UI components
- Tailwind CSS used to achieve a **clean, premium, and operator-friendly UI**

---

## Scalability Considerations

- Date controls adapt automatically to available data
- Color scaling is computed dynamically per dataset
- Architecture allows future extensions such as:
  - Live data ingestion
  - Backend APIs
  - Advanced AI-driven analysis modules

---

## Tech Stack

- **Frontend:** React.js, JavaScript (ES Modules), Vite  
- **Styling:** Tailwind CSS  
- **Visualization:** SVG  
- **Tooling:** Git, GitHub, VS Code  

---

## How to Run Locally

```bash
npm install
npm run dev
