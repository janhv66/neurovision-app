# app/main.py
from fastapi import FastAPI, UploadFile, File
from app.classify import classify_eeg
from app.generate_image import generate_eeg_image
import shutil
import os

app = FastAPI()

@app.post("/upload/")
async def upload_csv(file: UploadFile = File(...)):
    file_path = f"sample_data/{file.filename}"
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Step 1: Run classification
    classification_result = classify_eeg(file_path)

    # Step 2: Run image generation
    image_path = generate_eeg_image(file_path)

    return {
        "classification": classification_result,
        "image_url": image_path
    }
