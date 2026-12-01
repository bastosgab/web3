import api from './api';

export const getUsdBrlQuote = async () => {
    const response = await api.get('/cotacoes/USD-BRL');
    return response.data;
};