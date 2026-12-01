const express = require('express')
const router = express.Router()
const currencyController = require('../controllers/currencyController')

router.get('/cotacoes/USD-BRL', currencyController.getUsdBrlQuote)

module.exports = router