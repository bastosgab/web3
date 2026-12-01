const CurrencyQuote = require('../models/CurrencyQuote')

const AWESOME_API_URL = 'https://economia.awesomeapi.com.br/json/last/USD-BRL'

const getUsdBrlQuote = async () => {
    const response = await fetch(AWESOME_API_URL)

    if (!response.ok) {
        throw new Error('ERRO_AWESOME_API')
    }

    const data = await response.json()
    const quote = data.USDBRL

    if (!quote || !quote.bid) {
        throw new Error('COTACAO_INVALIDA')
    }

    const savedQuote = await CurrencyQuote.create({
        pair: quote.code + '-' + quote.codein,
        bid: quote.bid,
        ask: quote.ask,
        providerTimestamp: quote.timestamp,
    })

    return {
        id: savedQuote.id,
        par: savedQuote.pair,
        compra: Number(savedQuote.bid),
        venda: Number(savedQuote.ask),
        atualizadaEm: savedQuote.createdAt,
    }
}

module.exports = { getUsdBrlQuote }