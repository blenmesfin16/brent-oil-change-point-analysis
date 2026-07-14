import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';

const PriceChart = ({ apiUrl, changePoint }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrices();
  }, []);

  const fetchPrices = async () => {
    try {
      const response = await axios.get(`${apiUrl}/prices`);
      setData(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching prices:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <p>Loading chart...</p>;
  }

  const chartData = data.slice(0, 500).map(item => ({
    date: new Date(item.Date).toLocaleDateString(),
    price: item.Price
  }));

  const changePointDate = changePoint?.change_point?.date 
    ? new Date(changePoint.change_point.date).toLocaleDateString()
    : null;

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="date" 
          tick={{ fontSize: 10 }}
          interval={Math.floor(chartData.length / 20)}
        />
        <YAxis 
          domain={['auto', 'auto']}
          label={{ value: 'Price (USD)', angle: -90, position: 'insideLeft' }}
        />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="price"
          stroke="#2563eb"
          strokeWidth={1.5}
          dot={false}
          name="Brent Oil Price"
        />
        {changePointDate && (
          <ReferenceLine
            x={changePointDate}
            stroke="red"
            strokeDasharray="3 3"
            label={{
              value: 'Change Point',
              position: 'top',
              fill: 'red',
              fontSize: 12
            }}
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  );
};

export default PriceChart;