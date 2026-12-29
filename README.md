# SMARTBILL AI

A simple utility-meter billing anomaly detection prototype.

## Run locally
1. Install Python 3.10 or newer.
2. Open a terminal in this folder.
3. Run `pip install -r requirements.txt`
4. Run `uvicorn main:app --reload`
5. Open http://127.0.0.1:8000

API docs: http://127.0.0.1:8000/docs

## Deploy on Render
1. Push this folder's contents to a new GitHub repository.
2. In Render, choose New + → Web Service and connect that repository.
3. Runtime: Python. Build command: `pip install -r requirements.txt`
4. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Click Deploy.

This is a demonstration prototype using sample CSV data and rule-based risk scoring. It is not connected to real utility accounts or a trained ML model.
