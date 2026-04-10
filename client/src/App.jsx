import React, { useState, useEffect } from 'react';
import { getStocks, getBulkPrices } from './api';
import StockSelector from './components/StockSelector';
import SandboxTable from './components/SandboxTable';
import DiversityPieChart from './components/DiversityPieChart';
import './App.css';

function App() {
  const [allStocks, setAllStocks] = useState([]);
  const [budget, setBudget] = useState(0);
  const [selectedTickers, setSelectedTickers] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [isSandbox, setIsSandbox] = useState(false);

  useEffect(() => {
    getStocks()
      .then(data => {
        const options = data.map(s => ({ value: s.Symbol, label: `${s.Symbol} - ${s.Name}` }));
        setAllStocks(options);
      });
  }, []);


  const runGreedyAllocation = async () => {
    const symbolsToFetch = selectedTickers.map(t => t.value);

    try {
      const priceData = await getBulkPrices(symbolsToFetch);

      const sortedPrices = [...priceData].sort((a, b) => b.price - a.price);

      let currentRemainder = budget;
      let tempPortfolio = sortedPrices.map(item => ({
        symbol: item.symbol,
        price: item.price,
        sector: item.sector,
        shares: 0
      }));

      let addedInLastPass = true;

      while (addedInLastPass) {
        addedInLastPass = false;

        for (let item of tempPortfolio) {
          if (currentRemainder >= item.price) {
            item.shares += 1;
            currentRemainder -= item.price;
            addedInLastPass = true;
          }
        }
      }

      const finalPortfolio = tempPortfolio.filter(item => item.shares > 0);

      if (finalPortfolio.length === 0) {
        alert("Budget too low to buy even one share of these stocks!");
        return;
      }

      setPortfolio(finalPortfolio);
      setIsSandbox(true);

    } catch (err) {
      console.error(err);
      alert("Error fetching prices. Check API limits!");
    }
  };

  return (
    <div className="App">
      <h1 className="app-title">PortfolioPulse</h1>
      <p className="app-subtitle">Smart Portfolio Allocator</p>
      {!isSandbox ? (
        <div className="fade-in">
          <StockSelector
            budget={budget} setBudget={setBudget}
            allStocks={allStocks} setSelectedTickers={setSelectedTickers}
            onCalculate={runGreedyAllocation}
          />
        </div>
      ) : (
        <>
          <div className="sandbox-view fade-in">
            <SandboxTable
              budget={budget}
              portfolio={portfolio}
              setPortfolio={setPortfolio} /><DiversityPieChart portfolio={portfolio} />
          </div>

          <button className="back-btn" onClick={() => setIsSandbox(false)} style={{ marginTop: '20px' }}>
            ← Edit Stocks & Budget
          </button>
        </>




      )}
    </div>
  );
}

export default App;
