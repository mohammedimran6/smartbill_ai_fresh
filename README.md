⚡ SMARTBILL AI

Smart Electricity Meter Anomaly Detection & Risk Monitoring System

SMARTBILL AI is a web-based prototype designed to identify unusual electricity consumption patterns and help prioritise suspicious meter readings for further investigation.

The project aims to support electricity distribution providers by providing a centralised dashboard for monitoring meter readings, identifying potential anomalies and visualising risk categories.

---

🚨 Problem Statement

Electricity distribution providers manage a large number of electricity meters. Identifying unusual consumption patterns and suspicious readings across these meters can be challenging.

Manual monitoring can make it difficult to identify potential anomalies quickly and prioritise meters that require further inspection.

SMARTBILL AI aims to address this challenge through a centralised, data-driven monitoring platform.

💡 Proposed Solution

SMARTBILL AI analyses sample electricity meter readings using predefined rule-based detection logic.

It assigns risk scores and categorises meter records into:

- 🔴 High Risk
- 🟡 Medium Risk
- 🟢 Low Risk

The dashboard helps users view potential anomalies and identify cases that may require further investigation.

✨ Current Features

- Electricity meter monitoring dashboard.
- Total meter count and risk distribution.
- Rule-based anomaly identification.
- Risk scoring for meter records.
- High, Medium and Low risk categorisation.
- Anomaly case listing.
- Backend API integration.
- Web-based interface accessible through a deployed URL.

🖥️ Dashboard Overview

The current prototype uses 15 fictional sample meter records.

Metric| Demo Result
Total Meters| 15
High Risk| 6
Medium Risk| 1
Low Risk| 8

These figures represent sample demonstration data, not real electricity utility data.

🛠️ Technology Stack

Technology| Purpose
Python| Backend programming
FastAPI| REST API development
HTML| Webpage structure
CSS| Interface styling
JavaScript| Frontend functionality
GitHub| Source code management
Render| Application deployment

⚙️ How It Works

1. Sample electricity meter records are loaded by the application.
2. Predefined rules analyse the available readings.
3. The system identifies unusual consumption patterns.
4. A risk score and category are assigned.
5. The dashboard displays meter statistics and potential anomaly cases.
6. Users can review the flagged records for further investigation.

🏗️ Project Architecture

SMARTBILL AI
│
├── main.py
├── requirements.txt
├── Procfile
├── render.yaml
├── sample_readings.csv
├── README.md
│
└── static/
    ├── index.html
    ├── style.css
    └── app.js

🚀 Live Demo

Live Application: https://smartbill-ai-fresh.onrender.com/

GitHub Repository: https://github.com/mohammedimran6/smartbill_ai_fresh
🔮 Future Improvements

The project is currently an early-stage working prototype. Planned improvements include:

- Machine Learning-based anomaly detection.
- Database integration for persistent meter records.
- CSV and Excel upload functionality.
- Support for larger meter datasets.
- Advanced search and risk filtering.
- Individual meter profiles and historical consumption analysis.
- Investigation status management.
- Automated alerts for high-risk cases.
- Data visualisation and downloadable reports.
- Integration with real-time smart meter data.

⚠️ Current Limitations

- Uses fictional sample electricity meter data.
- Current anomaly detection is rule-based, not a trained Machine Learning model.
- Risk scores are demonstration scores and do not establish actual electricity theft or meter tampering.
- Real-world deployment would require validated datasets, testing and integration with authorised meter systems.

🎯 Project Objective

The long-term objective is to develop SMARTBILL AI into an intelligent electricity monitoring platform that helps identify unusual consumption patterns, prioritise meter inspections and support data-driven investigation workflows.

---

Project Status: Version 1.0 – Working Prototype

Built with: Python, FastAPI, HTML, CSS and JavaScript.

Developed as an ongoing learning and innovation project in AI/ML and software development.


