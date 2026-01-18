Solar Asset Observability – Performance Map
Overview

This project is a web-based visualization system built as part of the Software Engineering Internship Case Study: Solar Asset Observability for SuperPower.

The goal of the system is to help plant operators monitor the health of a solar plant by correlating physical spatial layout (where assets are located) with time-series performance data (how assets are performing over time). The application enables operators to quickly understand the overall state of the plant and drill down into individual assets to identify underperformance.

Problem Context

SuperPower is building an Operating System for Energy, where observability is a critical layer. Managing thousands of physical energy assets requires tools that make complex data intuitive and actionable for operators.

One of the core challenges addressed in this project is:

Rendering physical asset geometry accurately

Mapping performance metrics onto those assets

Allowing smooth navigation across time to observe trends and anomalies

Features
1. Spatial Rendering

Solar assets are rendered as SVG polygons, using geometry provided in map_ICR17.js

Polygons are automatically scaled and fitted using a computed viewBox

Each polygon represents a unique asset in the plant

2. Temporal Performance Visualization

Performance Ratio (PR) data is loaded dynamically from pr_ICR17.js

A date slider and dropdown allow navigation across available dates

The visualization updates smoothly as the selected date changes

3. Dynamic Styling

Assets are color-coded based on their PR value for the selected date

A clear red → green color scale is used to indicate low to high performance

Missing or invalid data is handled gracefully and visually distinguished

4. Asset Details

Hovering over an asset displays:

Asset ID

Exact PR value for the selected date

A side panel provides focused inspection for the currently hovered asset

5. Insights Panel (Bonus)

An Insights panel highlights assets that have experienced a significant performance drop over recent days

This demonstrates how heuristic or AI-driven insights can be integrated directly into an observability dashboard

Data Handling
Input Data

map_ICR17.js
Defines asset geometry using polygons (id, points)

pr_ICR17.js
Provides time-series performance data in the format:
pr_data[date][asset_id] = value

Parsing Strategy

The data loader dynamically parses available dates and assets

The system does not hard-code date ranges

New datasets (e.g., additional yearly files) can be integrated without UI changes

Architecture & Design Decisions

React + Vite for fast development and modular component design

SVG-based rendering for precise spatial control and performance

Clear separation of concerns:

Data loading & parsing

Visualization logic

UI components

Tailwind CSS used to create a clean, premium, and operator-friendly interface

Designed with clarity and responsiveness as primary goals

Scalability Considerations

Date controls adapt automatically to the dataset

Color scaling is computed dynamically per dataset

Architecture allows future extension to:

Live data ingestion

Backend APIs

Advanced AI-driven analysis modules

Tech Stack

Frontend: React.js, JavaScript (ES Modules), Vite

Styling: Tailwind CSS

Visualization: SVG

Tooling: Git, GitHub, VS Code

How to Run Locally
npm install
npm run dev


Then open the local development URL shown in the terminal (typically http://localhost:5173).

Assumptions

PR values are normalized or comparable within a given date range

Asset geometry does not change frequently

The primary user is a plant operator, not a technical user

Future Enhancements

Backend service for live data ingestion

Asset-level time-series charts

AI-powered root cause explanations

Exporting reports or snapshots

User roles and access control

Conclusion

This project demonstrates an approach to building a clear, scalable, and operator-focused observability tool for energy assets. It emphasizes thoughtful data visualization, clean architecture, and usability—key qualities required for real-world energy monitoring systems.
