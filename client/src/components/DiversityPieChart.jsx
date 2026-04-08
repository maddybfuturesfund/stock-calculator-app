import React from 'react';
import { PieChart, Pie, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const DiversityPieChart = ({ portfolio }) => {

    const sectorDataMap = portfolio.reduce((acc, stock) => {
        const sector = stock.sector || "Other";
        const value = stock.price * stock.shares;

        if (!acc[sector]) {
            acc[sector] = 0;
        }
        acc[sector] += value;
        return acc;
    }, {});

    const data = Object.keys(sectorDataMap).map((sectorName, index) => ({
        name: sectorName,
        value: parseFloat(sectorDataMap[sectorName].toFixed(2)),
        fill: COLORS[index % COLORS.length]
    }));

    return (
        <div style={{ width: '100%', height: 350, marginTop: '30px', textAlign: 'center' }}>
            <h3>Diversification by Sector</h3>
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        nameKey="name"
                    >
                    </Pie>
                    <Tooltip formatter={(value) => `$${value}`} />
                    <Legend verticalAlign="bottom" height={36} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default DiversityPieChart;