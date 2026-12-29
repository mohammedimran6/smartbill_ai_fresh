from pathlib import Path
import csv
from fastapi import FastAPI, HTTPException
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

BASE = Path(__file__).resolve().parent
DATA = BASE / "sample_readings.csv"

app = FastAPI(title="SMARTBILL AI", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.mount("/static", StaticFiles(directory=BASE / "static"), name="static")

def load_cases():
    rows = []
    with DATA.open(newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            previous = float(row["previous_reading"])
            current = float(row["current_reading"])
            usage = current - previous
            reason = []
            if current < previous:
                reason.append("Reading rollback")
            if usage < 0:
                risk, status = 98, "High"
            elif usage == 0:
                risk, status = 75, "High"
                reason.append("Zero consumption")
            elif usage > float(row["expected_max"]):
                risk, status = 82, "High"
                reason.append("Unusually high consumption")
            elif usage > float(row["expected_max"]) * 0.75:
                risk, status = 48, "Medium"
                reason.append("Usage above normal range")
            else:
                risk, status = 12, "Low"
                reason.append("Within expected range")
            if not reason:
                reason = ["No issue detected"]
            rows.append({
                "meter_id": row["meter_id"],
                "customer": row["customer"],
                "area": row["area"],
                "previous_reading": previous,
                "current_reading": current,
                "usage": usage,
                "expected_max": float(row["expected_max"]),
                "risk": risk,
                "status": status,
                "reason": ", ".join(reason),
            })
    return rows

@app.get("/", response_class=HTMLResponse)
def home():
    return (BASE / "static" / "index.html").read_text(encoding="utf-8")

@app.get("/api/health")
def health():
    return {"status": "ok", "app": "SMARTBILL AI"}

@app.get("/api/cases")
def cases():
    return load_cases()

@app.get("/api/dashboard")
def dashboard():
    rows = load_cases()
    return {
        "total_meters": len(rows),
        "high_risk": sum(r["status"] == "High" for r in rows),
        "medium_risk": sum(r["status"] == "Medium" for r in rows),
        "low_risk": sum(r["status"] == "Low" for r in rows),
        "average_risk": round(sum(r["risk"] for r in rows) / len(rows), 1) if rows else 0,
    }

class Verification(BaseModel):
    meter_id: str
    outcome: str
    note: str = ""

@app.post("/api/verify")
def verify(payload: Verification):
    allowed = {"confirmed", "false_alarm", "needs_review"}
    if payload.outcome not in allowed:
        raise HTTPException(status_code=400, detail="Invalid verification outcome")
    log_file = BASE / "verification_outcomes.csv"
    exists = log_file.exists()
    with log_file.open("a", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["meter_id", "outcome", "note"])
        if not exists:
            writer.writeheader()
        writer.writerow(payload.model_dump())
    return {"saved": True, "message": "Verification saved"}
