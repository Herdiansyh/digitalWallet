import api from './api';

// Transaction Services sesuai API routes
// GET /api/transactions - index
export const getTransactions = async () => {
  try {
    const response = await api.get('/transactions');
    return response.data;
  } catch (error) {
    console.error('GET TRANSACTIONS ERROR:', error.response?.data || error.message);
    throw error;
  }
};

// POST /api/transactions - store
export const createTransaction = async (transactionData) => {
  try {
    const response = await api.post('/transactions', transactionData);
    return response.data;
  } catch (error) {
    console.error('CREATE TRANSACTION ERROR:', error.response?.data || error.message);
    throw error;
  }
};

// GET /api/transactions/summary - summary
export const getTransactionSummary = async () => {
  try {
    const response = await api.get('/transactions/summary');
    return response.data;
  } catch (error) {
    console.error('GET SUMMARY ERROR:', error.response?.data || error.message);
    throw error;
  }
};

// GET /api/transactions/{id} - show
export const getTransaction = async (id) => {
  try {
    const response = await api.get(`/transactions/${id}`);
    return response.data;
  } catch (error) {
    console.error('GET TRANSACTION ERROR:', error.response?.data || error.message);
    throw error;
  }
};

// PUT /api/transactions/{id} - update
export const updateTransaction = async (id, transactionData) => {
  try {
    const response = await api.put(`/transactions/${id}`, transactionData);
    return response.data;
  } catch (error) {
    console.error('UPDATE TRANSACTION ERROR:', error.response?.data || error.message);
    throw error;
  }
};

// DELETE /api/transactions/{id} - destroy
export const deleteTransaction = async (id) => {
  try {
    const response = await api.delete(`/transactions/${id}`);
    return response.data;
  } catch (error) {
    console.error('DELETE TRANSACTION ERROR:', error.response?.data || error.message);
    throw error;
  }
};
