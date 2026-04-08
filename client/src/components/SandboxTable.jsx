import React from 'react';

const SandboxTable = ({ budget, portfolio, setPortfolio }) => {
    const totalCost = portfolio.reduce((sum, s) => sum + (s.price * s.shares), 0);
    const remaining = budget - totalCost;

    const updateShares = (index, newAmount) => {
        const updated = [...portfolio];
        updated[index].shares = parseInt(newAmount) || 0;
        setPortfolio(updated);
    };

    return (
        <div className="sandbox-container">
            <h2>2. Investment Sandbox</h2>
            <div className={`status-bar ${remaining < 0 ? 'error' : ''}`}>
                <p>Budget: <strong>${budget}</strong></p>
                <p>Spent: <strong>${totalCost.toFixed(2)}</strong></p>
                <p>Remaining: <strong>${remaining.toFixed(2)}</strong></p>
            </div>

            {remaining < 0 && <div className="error-msg">⚠️ Warning: You are over budget!</div>}

            <table className="stock-table">
                <thead>
                    <tr>
                        <th>Symbol</th>
                        <th>Current Price</th>
                        <th>Shares</th>
                        <th>Total Cost</th>
                    </tr>
                </thead>
                <tbody>
                    {portfolio.map((stock, i) => (
                        <tr key={stock.symbol}>
                            <td>{stock.symbol}</td>
                            <td>${stock.price}</td>
                            <td>
                                <input
                                    type="number"
                                    value={stock.shares}
                                    onChange={(e) => updateShares(i, e.target.value)}
                                />
                            </td>
                            <td>${(stock.price * stock.shares).toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default SandboxTable;