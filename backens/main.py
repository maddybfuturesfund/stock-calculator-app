from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Success! The backend is running."}