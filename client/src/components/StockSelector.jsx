import React from 'react';
import Select from 'react-select';

const StockSelector = ({ budget, setBudget, allStocks, setSelectedTickers, onCalculate }) => {
    return (
        <div className="card">
            <h2>1. Set Your Strategy</h2>
            <label>Initial Investment ($)</label>
            <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                placeholder="e.g. 1000"
            />

            <label style={{ marginTop: '15px', display: 'block' }}>Select Stocks</label>
            <Select
                isMulti
                options={allStocks}
                onChange={setSelectedTickers}
                placeholder="Search stocks..."
            />

            <button onClick={onCalculate} disabled={budget <= 0}>
                Generate Sandbox Plan
            </button>
        </div>
    );
};

export default StockSelector;