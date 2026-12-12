from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pathlib import Path
from backend.nlp_pipeline import analyze_text

app = FastAPI()

BASE_DIR = Path(__file__).resolve().parent.parent

app.mount("/css", StaticFiles(directory=BASE_DIR / "css"), name="css")
app.mount("/images", StaticFiles(directory=BASE_DIR / "images"), name="images")

class AnalyzeRequest(BaseModel):
    text: str

@app.get("/")
def root():
    return FileResponse(BASE_DIR / "index.html")

@app.get("/script.js")
def javascript():
    return FileResponse(BASE_DIR / "script.js", media_type="application/javascript")

@app.get("/storage.js")
def storage_javascript():
    return FileResponse(
        BASE_DIR / "storage.js",
        media_type="application/javascript"
    )

@app.get("/saved")
def saved_page():
    return FileResponse(BASE_DIR / "saved.html")

@app.get("/suggested")
def suggested_page():
    return FileResponse(BASE_DIR / "suggested.html")

@app.get("/saved.js")
def saved_javascript():
    return FileResponse(
        BASE_DIR / "saved.js", media_type="application/javascript"
    )

@app.get("/suggested.js")
def suggested_javascript():
    return FileResponse(
        BASE_DIR / "suggested.js", media_type="application/javascript"
    )

@app.post("/analyze")
def analyze(request: AnalyzeRequest):
    return analyze_text(request.text)
