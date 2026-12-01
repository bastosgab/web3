const currencyService = require('../services/currencyService')

const getUsdBrlQuote = async (req, res) => {
    try {
        const quote = await currencyService.getUsdBrlQuote()
        return res.status(200).json(quote)
    } catch (error) {
        return res.status(502).json({ erro: 'Erro ao consultar a cotação do dólar' })
    }
}

module.exports = { getUsdBrlQuote }