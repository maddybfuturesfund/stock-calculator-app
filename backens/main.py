import os
import requests
import pandas as pd
from dotenv import load_dotenv
from fastapi import FastAPI

load_dotenv()
API_KEY = os.getenv("STOCK_API_KEY")

stocks_df = pd.read_csv("stocks.csv")
stock_list = stocks_df[['Symbol', 'Name']].to_dict(orient="records")

app = FastAPI()

@app.get("/")
def home():
    url = f"https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=AGMH&apikey={API_KEY}"
    r = requests.get(url)
    data = r.json()

    return {"message": data}