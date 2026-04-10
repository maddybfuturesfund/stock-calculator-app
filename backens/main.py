import os
import requests
import time
import pandas as pd
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()
API_KEY = os.getenv("STOCK_API_KEY")

try:
    stocks_df = pd.read_csv("stocks.csv", encoding='utf-8', sep=',', on_bad_lines='skip', engine='python')
    stocks_df = stocks_df.dropna(how='all')
    stocks_df = stocks_df.fillna("Unknown")
    stock_list = stocks_df[['Symbol', 'Name', 'Sector']].to_dict(orient="records")
    print(f"✅ Successfully loaded {len(stock_list)} stocks from {'stocks.csv'}")

except Exception as e:
    print(f"Error loading CSV: {e}")
    stock_list = []

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/stocks")
def get_stocks():
    return stock_list


@app.get("/bulk-prices")
def get_bulk_prices(symbols: str):
    ticker_list = symbols.split(",")
    results = []
    
    for symbol in ticker_list:
        url = f"https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol={symbol}&apikey={API_KEY}"
        r = requests.get(url)
        data = r.json()
        
        quote = data.get("Global Quote", {})
        price_str = quote.get("05. price", "0")
        price = float(price_str)

        sector_info = stocks_df.loc[stocks_df['Symbol'] == symbol, 'Sector'].values
        sector = sector_info[0] if len(sector_info) > 0 else "Unknown"


        
        if price > 0:
            results.append({"symbol": symbol, "price": price, "sector": sector})
        
        time.sleep(1.5) 
        
    return results

  