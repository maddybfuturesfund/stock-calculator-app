import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://127.0.0.1:8000',
  });

export const getStocks = async () => {
    try {
      const response = await apiClient.get('/stocks');
      return response.data; 
    } catch (error) {
      console.error("Failed to fetch stock list:", error);
      throw error;
    }
  };

export const getBulkPrices = async (symbolsArray) => {
    const symbolsString = symbolsArray.join(",");
    const response = await apiClient.get(`/bulk-prices?symbols=${symbolsString}`);
    return response.data; 
  };