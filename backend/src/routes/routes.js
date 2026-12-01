const express = require('express')
const router = express.Router()
const userRoutes = require('./userRoutes')
const cepRoutes = require('./cepRoutes')
const currencyRoutes = require('./currencyRoutes')

router.use('/users', userRoutes)
router.use('/', cepRoutes)
router.use('/', currencyRoutes)

module.exports = router